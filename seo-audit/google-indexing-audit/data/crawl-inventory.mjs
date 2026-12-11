// SEO audit crawl: fetch every sitemap URL, extract SEO signals, emit JSON+CSV data.
// Read-only against production. Concurrency 5, browser UA.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const BASE = 'https://fancyfont.tools';
const urls = readFileSync(new URL('./sitemaps/all-urls.txt', import.meta.url), 'utf8')
  .split('\n').map(s => s.trim()).filter(Boolean);

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

function attr(html, tag, attrName) {
  const re = new RegExp(`<${tag}[^>]*${attrName}\\s*=\\s*["']([^"']*)["'][^>]*>`, 'i');
  const m = html.match(re);
  return m ? m[1] : '';
}

function parsePage(html, finalUrl) {
  const out = {};
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? '';
  out.canonical = (head.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) || head.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i) || [])[1] ?? '';
  out.title = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() ?? '';
  out.metaDesc = (head.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) || [])[1] ?? '';
  out.metaRobots = (head.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) || [])[1] ?? '';
  out.htmlLang = attr(html, 'html', 'lang');
  out.ogUrl = (head.match(/<meta[^>]*property=["']og:url["'][^>]*content=["']([^"']*)["']/i) || [])[1] ?? '';
  // hreflang alternates
  const hreflangs = [];
  const linkRe = /<link[^>]*rel=["']alternate["'][^>]*>/gi;
  for (const linkTag of head.match(linkRe) ?? []) {
    const hreflang = (linkTag.match(/hreflang=["']([^"']*)["']/i) || [])[1];
    const href = (linkTag.match(/href=["']([^"']*)["']/i) || [])[1];
    if (hreflang && href) hreflangs.push({ hreflang, href });
  }
  out.hreflang = hreflangs;
  // JSON-LD types
  out.ldTypes = [...html.matchAll(/application\/ld\+json[\s\S]*?"@type"\s*:\s*"([^"]+)"/g)].map(m => m[1]);
  // h1 + text length
  const body = html.match(/<body[\s\S]*?<\/body>/i)?.[0] ?? html;
  out.h1 = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).slice(0, 3);
  const text = body.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  out.textWords = text.split(' ').length;
  out.contentHash = createHash('sha1').update(text).digest('hex').slice(0, 12);
  // internal links
  const links = new Set();
  for (const m of body.matchAll(/<a[^>]*href=["']([^"'#]*)["']/gi)) {
    let h = m[1];
    if (h.startsWith('/')) h = BASE + h;
    else if (h.startsWith('./')) h = finalUrl.replace(/[^/]*$/, '') + h.slice(2);
    if (h.startsWith(BASE)) {
      h = h.replace(/\/$/, '').split('?')[0].split('#')[0];
      if (h === BASE || h === '') h = BASE;
      links.add(h === BASE ? '/' : h.replace(BASE, '') + '/');
    }
  }
  out.outlinks = [...links];
  return out;
}

async function fetchOne(url) {
  const rec = { url, language: url.replace(BASE, '').split('/')[1] || 'en', page_type: '' };
  try {
    // pass 1: no-follow to capture direct status
    const r1 = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000) });
    rec.http_status = r1.status;
    rec.redirect_target = r1.headers.get('location') ?? '';
    const html = r1.status === 200 ? await r1.text() : '';
    rec.byte_size = html.length;
    if (html) Object.assign(rec, parsePage(html, url));
    rec.fetch_error = '';
  } catch (e) {
    rec.http_status = 0; rec.fetch_error = String(e.message ?? e).slice(0, 120);
  }
  return rec;
}

async function main() {
  const results = [];
  let i = 0;
  const workers = Array.from({ length: 5 }, async () => {
    while (i < urls.length) {
      const idx = i++;
      const rec = await fetchOne(urls[idx]);
      results[idx] = rec;
      if (rec.http_status !== 200) console.error(`!! ${rec.http_status} ${rec.url} ${rec.fetch_error}`);
    }
  });
  await Promise.all(workers);
  writeFileSync(new URL('./inventory.json', import.meta.url), JSON.stringify(results, null, 1));
  console.log(`done: ${results.length} urls, non200=${results.filter(r => r.http_status !== 200).length}`);
}
main();
