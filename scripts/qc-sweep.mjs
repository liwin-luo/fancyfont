// QC sweep for static export: objective rubric checks across all pages.
// Output: seo/audit-2026-11-24/data/qc-report.json + text/<slug>.txt + summary printed to stdout.
import { readdirSync, readFileSync, mkdirSync, writeFileSync, statSync, existsSync } from 'fs';
import { join, basename, extname, relative } from 'path';

const ROOT = '/Users/luogangming/projects-b/fancyfont/out';
const DATA = '/Users/luogangming/projects-b/fancyfont/seo/audit-2026-11-24/data';
mkdirSync(join(DATA, 'text'), { recursive: true });

function walk(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const stripBlocks = (h) => h.replace(/<(script|style|noscript|svg|template|select|button)[\s\S]*?<\/\1>/gi, ' ');
function extractMain(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : (html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html);
}
const decode = (s) => s
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#39;|&apos;|&rsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"')
  .replace(/&[a-z]+;/gi, ' ');
const textOf = (h) => decode(stripBlocks(h)
  .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/section|\/article|\/blockquote|\/figcaption)[^>]*>/gi, '\n')
  .replace(/<[^>]+>/g, ' '))
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*/g, '\n').trim();
const wordsOf = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const cjkShare = (t) => { const cjk = (t.match(/[\u4e00-\u9fff]/g) || []).length; return cjk / Math.max(1, t.replace(/\s/g, '').length); };

const AI_CLICHE = [
  'in today\'s digital', 'ever-evolving', 'ever-changing', 'look no further', 'it is important to note', "it's important to note",
  'in conclusion', 'in the realm of', 'delve into', 'delves into', 'navigate the world', 'tapestry', 'game-changer',
  'whether you are a', "whether you're a", 'elevate your', 'unlock the power', 'seamless', 'hassle-free',
  '随着互联网', '随着社会', '随着科技', '总而言之', '综上所述', '众所周知', '不可否认', '在当今', '扮演着重要的角色', '值得一提', '温馨提示', '赋能', '痛点',
];
const HYPE = ['ultimate', 'shocking', 'must-see', 'insane', 'mind-blowing', '震惊', '终极', '必看', '逆天', '爆肝'];

function parseAttrs(tag) {
  const attrs = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)=["']([^"']*)["']/g)) attrs[m[1].toLowerCase()] = m[2];
  return attrs;
}
function jsonldTypes(html) {
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const rec = (obj) => {
        if (Array.isArray(obj)) obj.forEach(rec);
        else if (obj && typeof obj === 'object') {
          if (obj['@type']) types.push(...[].concat(obj['@type']));
          if (obj['@graph']) rec(obj['@graph']);
        }
      };
      rec(JSON.parse(m[1].trim()));
    } catch { types.push('PARSE_ERROR'); }
  }
  return types;
}

function imgInfo(html, slug) {
  const imgs = [...html.matchAll(/<img\s[^>]*>/gi)].map((m) => parseAttrs(m[0]));
  const noAlt = imgs.filter((i) => !i.alt || !i.alt.trim());
  const badName = imgs.filter((i) => {
    const b = basename((i.src || '').split('?')[0], extname(i.src || ''));
    return !b || /^[0-9a-f]{10,}$/i.test(b) || /\d{8,}/.test(b) || /^(image|img|photo|screenshot)[-_]?\d*$/i.test(b);
  });
  let kbTotal = 0, kbMissing = 0;
  for (const i of imgs) {
    const src = (i.src || '').split('?')[0];
    if (!src) continue;
    const p = src.startsWith('/') ? join(ROOT, src) : null;
    if (p && existsSync(p)) kbTotal += statSync(p).size / 1024; else kbMissing++;
  }
  return { count: imgs.length, noAlt: noAlt.length, badName: badName.length, kbTotal: Math.round(kbTotal), bigImgs: imgs.filter((i) => { const s = (i.src || '').split('?')[0]; const p = s.startsWith('/') ? join(ROOT, s) : null; return p && existsSync(p) && statSync(p).size / 1024 > 200; }).length, unresolved: kbMissing };
}

function shingles(text, locale) {
  if (locale === 'zh') {
    const s = text.replace(/[\s\p{P}]/gu, '');
    const out = new Set();
    for (let i = 0; i + 20 <= s.length; i += 5) out.add(s.slice(i, i + 20));
    return out;
  }
  const ws = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const out = new Set();
  for (let i = 0; i + 5 <= ws.length; i++) out.add(ws.slice(i, i + 5).join(' '));
  return out;
}

const files = walk(ROOT).filter((f) => !f.includes('/404/'));
const pages = [];
const slugOf = (f) => relative(ROOT, f).replace(/\.html$/, '').replace(/\/index$/, '') || '(home)';

for (const f of files) {
  const slug = slugOf(f);
  const html = readFileSync(f, 'utf8');
  const locale = /^\/?(zh|es|pt-br|de)\//.test(slug) ? slug.split('/')[0] : (slug === '(home)' ? 'en' : 'en');
  const main = extractMain(html);
  const text = textOf(main);
  const fullText = textOf(stripBlocks(html));
  const ws = wordsOf(text);
  const isCJK = cjkShare(text) > 0.3;
  const wc = isCJK ? Math.round((text.match(/[\u4e00-\u9fff]/g) || []).length / 2) : ws.length;

  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '');
  const metas = [...html.matchAll(/<meta\s[^>]*>/gi)].map((m) => parseAttrs(m[0]));
  const desc = decode(metas.find((m) => m.name === 'description')?.content ?? '');
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0] ?? '';
  const canonicalHref = canonical ? parseAttrs(canonical).href : '';
  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);

  const h1s = [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(textOf(m[1])).trim());
  const h2n = (main.match(/<h2[\s>]/gi) || []).length;
  const h3n = (main.match(/<h3[\s>]/gi) || []).length;
  const listN = (main.match(/<[uo]l[\s>]/gi) || []).length;
  const tabN = (main.match(/<table[\s>]/gi) || []).length;
  const paras = [...main.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => decode(textOf(m[1])).trim()).filter((p) => p.length > 0);
  const paraWords = paras.map((p) => wordsOf(p).length);
  const textWall = Math.max(0, ...paraWords);

  // internal links inside main content only
  const links = [...main.matchAll(/<a\s[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map((m) => ({ href: m[1].split('#')[0], anchor: decode(textOf(m[2])).trim() }))
    .filter((l) => l.href.startsWith('/') && !l.href.startsWith('//') && !l.href.startsWith('/_next'));
  const uniqTargets = [...new Set(links.map((l) => l.href))].filter((h) => h && h !== '');
  const genericAnchor = links.filter((l) => /^(click here|learn more|read more|here|this|more|查看更多|点击这里|了解更多|点击此处)$/i.test(l.anchor)).length;

  // keyword = slug phrase
  const slugWords = (slug === '(home)' ? 'fancy fonts' : slug.replace(/^(zh|es|pt-br|de)\//, '')).replace(/-/g, ' ').toLowerCase();
  const phrase = slugWords;
  const phraseN = (text.toLowerCase().match(new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  const headWord = slugWords.split(' ').filter((w) => !['fonts', 'font', 'generator', 'text', 'generator'].includes(w)).sort((a, b) => b.length - a.length)[0] || slugWords.split(' ')[0];
  const headN = (text.toLowerCase().match(new RegExp(headWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  const per500 = wc > 0 ? +((phraseN / wc) * 500).toFixed(2) : 0;

  const clicheHits = {};
  for (const c of AI_CLICHE) {
    const n = (fullText.toLowerCase().match(new RegExp(c.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    if (n) clicheHits[c] = n;
  }
  const hypeHits = HYPE.filter((h) => new RegExp(h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(title + ' ' + h1s.join(' ')));

  const imgs = imgInfo(html, slug);
  const sh = shingles(text, locale === 'zh' ? 'zh' : 'en');

  writeFileSync(join(DATA, 'text', slug.replace(/\//g, '__') + '.txt'), `URL: /${slug}\nTITLE: ${title}\nH1: ${h1s.join(' | ')}\n---\n${text}`);

  pages.push({
    slug, locale, wc, title, titleLen: title.length, desc, descLen: desc.length,
    canonical: canonicalHref, h1s, h2n, h3n, listN, tabN, paras: paras.length, textWall,
    internalLinks: uniqTargets.length, genericAnchor, jsonld: jsonldTypes(html),
    phraseN, headWord, headN, per500, clicheHits, hypeHits, imgs, hasViewport,
    shingleN: sh.size, _sh: sh,
  });
}

// pairwise similarity within same locale
const twins = {};
const topPairs = [];
for (let i = 0; i < pages.length; i++) {
  for (let j = i + 1; j < pages.length; j++) {
    const a = pages[i], b = pages[j];
    if (a.locale !== b.locale || a.shingleN < 20 || b.shingleN < 20) continue;
    let inter = 0;
    const [small, big] = a.shingleN <= b.shingleN ? [a, b] : [b, a];
    for (const s of small._sh) if (big._sh.has(s)) inter++;
    const contAB = inter / a.shingleN, contBA = inter / b.shingleN;
    a.twin = a.twin && a.twin.c >= contAB ? a.twin : { twin: b.slug, c: +contAB.toFixed(2) };
    b.twin = b.twin && b.twin.c >= contBA ? b.twin : { twin: a.slug, c: +contBA.toFixed(2) };
    if (Math.max(contAB, contBA) > 0.35) topPairs.push({ a: a.slug, b: b.slug, ab: +contAB.toFixed(2), ba: +contBA.toFixed(2) });
  }
}

// duplicates
const byTitle = {}, byDesc = {};
for (const p of pages) {
  const k = p.title.toLowerCase().trim();
  (byTitle[k] = byTitle[k] || []).push(p.slug);
  const dk = p.desc.toLowerCase().trim().slice(0, 80);
  (byDesc[dk] = byDesc[dk] || []).push(p.slug);
}
const dupTitles = Object.entries(byTitle).filter(([, v]) => v.length > 1);
const dupDescs = Object.entries(byDesc).filter(([, v]) => v.length > 1);

// cleanup shingle sets from JSON payload
const slim = pages.map(({ _sh, ...rest }) => rest);
writeFileSync(join(DATA, 'qc-report.json'), JSON.stringify({ generated: new Date().toISOString(), n: slim.length, dupTitles, dupDescs, topPairs: topPairs.sort((x, y) => Math.max(y.ab, y.ba) - Math.max(x.ab, x.ba)).slice(0, 40), pages: slim }, null, 1));

// ---- stdout summary ----
const flag = (arr, msg) => { if (arr.length) { console.log(`\n## ${msg} (${arr.length})`); console.log(arr.slice(0, 25).join('\n')); } };
console.log(`PAGES: ${slim.length}`);
flag(slim.filter((p) => p.per500 > 5 && p.wc > 200).map((p) => `${p.slug} phrase="${p.phraseN}" per500=${p.per500}`), 'RED1 keyword stuffing (phrase >5/500w)');
flag(slim.filter((p) => p.headN / Math.max(1, p.wc) * 500 > 12).map((p) => `${p.slug} head="${p.headWord}" n=${p.headN} per500=${(p.headN / p.wc * 500).toFixed(1)}`), 'RED1b headword very dense (>12/500w)');
flag(slim.filter((p) => Object.values(p.clicheHits).reduce((a, b) => a + b, 0) >= 2).map((p) => `${p.slug} ${JSON.stringify(p.clicheHits)}`), 'RED5 AI cliches (>=2 hits)');
flag(slim.filter((p) => p.hypeHits.length).map((p) => `${p.slug} [${p.hypeHits.join(',')}]`), 'HYPE in title/H1');
flag(slim.filter((p) => p.titleLen > 60).map((p) => `${p.slug} len=${p.titleLen}`), 'TITLE >60 chars');
flag(slim.filter((p) => p.titleLen < 15).map((p) => `${p.slug} len=${p.titleLen}`), 'TITLE <15 chars');
flag(slim.filter((p) => p.descLen === 0).map((p) => p.slug), 'META DESC missing');
flag(slim.filter((p) => p.descLen > 160).map((p) => `${p.slug} len=${p.descLen}`), 'META DESC >160');
flag(dupTitles.map(([k, v]) => `"${k}" -> ${v.join(', ')}`), 'DUP TITLES');
flag(dupDescs.map(([k, v]) => `"${k}" -> ${v.join(', ')}`), 'DUP DESCS(80char)');
flag(slim.filter((p) => p.h1s.length !== 1).map((p) => `${p.slug} h1=${p.h1s.length}`), 'H1 count != 1');
flag(slim.filter((p) => p.wc < 250).map((p) => `${p.slug} wc=${p.wc}`), 'THIN pages (<250w main)');
flag(slim.filter((p) => p.internalLinks < 2).map((p) => `${p.slug} links=${p.internalLinks}`), '<2 internal content links');
flag(slim.filter((p) => p.jsonld.length === 0).map((p) => p.slug), 'NO JSON-LD');
flag(slim.filter((p) => p.imgs.noAlt > 0).map((p) => `${p.slug} noAlt=${p.imgs.noAlt}/${p.imgs.count}`), 'IMGS missing alt');
flag(slim.filter((p) => p.imgs.badName > 0).map((p) => `${p.slug} badName=${p.imgs.badName}`), 'IMGS bad filename');
flag(slim.filter((p) => p.imgs.bigImgs > 0).map((p) => `${p.slug} >200KB:${p.imgs.bigImgs} totalKB=${p.imgs.kbTotal}`), 'IMGS >200KB');
flag(slim.filter((p) => p.textWall > 130).map((p) => `${p.slug} maxParaWords=${p.textWall}`), 'TEXT WALLS (para >130w)');
flag(slim.filter((p) => p.genericAnchor > 0).map((p) => `${p.slug} generic=${p.genericAnchor}`), 'GENERIC anchors');
flag(topPairs.sort((x, y) => Math.max(y.ab, y.ba) - Math.max(x.ab, x.ba)).slice(0, 25).map((p) => `${p.a} <-> ${p.b} (a->b ${p.ab}, b->a ${p.ba})`), 'SIMILARITY >0.35 pairs (top25)');
