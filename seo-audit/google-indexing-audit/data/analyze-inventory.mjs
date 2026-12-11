// Analyze inventory.json: canonical/hreflang/duplication/inlinks
import { readFileSync, writeFileSync } from 'node:fs';
const inv = JSON.parse(readFileSync(new URL('./inventory.json', import.meta.url), import.meta.url ? undefined : undefined));
const BASE = 'https://fancyfont.tools';
const byUrl = new Map(inv.map(r => [r.url, r]));
const norm = u => { if (!u) return ''; u = u.split('?')[0].split('#')[0]; if (!u.endsWith('/') && u !== BASE) u += '/'; return u; };

console.log('== 1. HTTP/robots ==');
console.log('non200:', inv.filter(r => r.http_status !== 200).length);
console.log('noindex meta:', inv.filter(r => /noindex/i.test(r.metaRobots ?? '')).map(r => r.url));

console.log('\n== 2. Canonical ==');
const selfCanon = [], nonSelf = [], missingCanon = [];
for (const r of inv) {
  const c = norm(r.canonical);
  if (!r.canonical) missingCanon.push(r.url);
  else if (c === norm(r.url)) selfCanon.push(r.url);
  else nonSelf.push({ url: r.url, canonical: r.canonical });
}
console.log('self-canonical:', selfCanon.length, '| non-self:', nonSelf.length, '| missing:', missingCanon.length);
console.log('non-self list:', JSON.stringify(nonSelf, null, 1).slice(0, 2000));
console.log('missing list:', missingCanon.slice(0, 20));

console.log('\n== 3. hreflang ==');
const noHf = inv.filter(r => !r.hreflang || r.hreflang.length === 0);
console.log('pages WITHOUT hreflang:', noHf.length, noHf.slice(0, 10).map(r => r.url));
// group pages by "slug path" (strip language prefix) to check hreflang clusters
const cluster = new Map();
for (const r of inv) {
  const p = r.url.replace(BASE, '/');
  let key;
  if (/^\/(en|es|de|pt-br|zh|zh-cn|id)\//.test(p)) key = p.replace(/^\/(en|es|de|pt-br|zh|zh-cn|id)\//, '/');
  else key = p; // root-level = en (unprefixed)
  if (!cluster.has(key)) cluster.set(key, []);
  cluster.get(key).push({ url: r.url, lang: r.language, page: r });
}
console.log('clusters (logical paths):', cluster.size);
// expected full set: what hreflang sets do pages declare?
const declaredSetSizes = {};
for (const r of inv) {
  if (!r.hreflang?.length) continue;
  const sig = r.hreflang.map(h => h.hreflang).sort().join(',');
  declaredSetSizes[sig] = (declaredSetSizes[sig] ?? 0) + 1;
}
console.log('hreflang signature distribution:', JSON.stringify(declaredSetSizes, null, 1));
// check hreflang targets resolve to 200 pages in our crawl
const badTargets = [];
for (const r of inv) {
  for (const h of r.hreflang ?? []) {
    const t = norm(h.href);
    if (!t.startsWith(BASE)) { badTargets.push({ url: r.url, target: h.href, why: 'offsite' }); continue; }
    const tgt = byUrl.get(t);
    if (!tgt || tgt.http_status !== 200) badTargets.push({ url: r.url, lang: h.hreflang, target: h.href, why: 'not-200-in-crawl' });
  }
}
console.log('hreflang targets not resolving (within sitemap universe):', badTargets.length);
console.log(JSON.stringify(badTargets.slice(0, 30), null, 1));

console.log('\n== 4. html lang vs URL ==');
const langMismatch = inv.filter(r => {
  const p = r.url.replace(BASE, '');
  const seg = p.split('/')[1];
  const l = r.htmlLang ?? '';
  if (['es','de','pt-br','zh','zh-cn','id','en'].includes(seg)) {
    const ok = seg === 'pt-br' ? (l === 'pt-BR' || l === 'pt-br') : l.toLowerCase().startsWith(seg === 'en' ? 'en' : seg.split('-')[0]);
    return !ok;
  }
  // root pages should be en
  return !(l.toLowerCase().startsWith('en'));
});
console.log('html lang mismatch count:', langMismatch.length);
console.log(langMismatch.slice(0, 15).map(r => `${r.url} lang=${r.htmlLang}`));

console.log('\n== 5. Duplicate content (same hash, same language) ==');
const hashGroups = new Map();
for (const r of inv) {
  const k = (r.language ?? '') + '|' + (r.contentHash ?? '');
  if (!r.contentHash) continue;
  if (!hashGroups.has(k)) hashGroups.set(k, []);
  hashGroups.get(k).push(r.url);
}
let dupCount = 0;
for (const [k, group] of hashGroups) if (group.length > 1) { dupCount++; console.log(`[dup x${group.length}]`, group.join(' , ')); }
console.log('dup groups:', dupCount);

console.log('\n== 6. Inlinks / orphans ==');
const inMap = new Map();
for (const r of inv) for (const l of r.outlinks ?? []) {
  const t = norm(l.startsWith('http') ? l : BASE + l);
  inMap.set(t, (inMap.get(t) ?? 0) + 1);
}
const orphanSitemap = inv.filter(r => (inMap.get(norm(r.url)) ?? 0) === 0);
console.log('sitemap pages with 0 inlinks from other sitemap pages:', orphanSitemap.length);
console.log(orphanSitemap.map(r => r.url).slice(0, 40));
// inlink stats
const inCounts = inv.map(r => ({ url: r.url, inl: inMap.get(norm(r.url)) ?? 0 }));
inCounts.sort((a, b) => a.inl - b.inl);
console.log('lowest inlinks:', JSON.stringify(inCounts.slice(0, 12)));
console.log('homepage outlinks:', inv.find(r => r.url === BASE + '/').outlinks.length);

// text length extremes
const short = inv.filter(r => (r.textWords ?? 0) < 150).map(r => ({ url: r.url, w: r.textWords, lang: r.language }));
console.log('\n== 7. Thin pages (<150 words):', short.length);
console.log(short.slice(0, 20));

writeFileSync(new URL('./analysis-summary.json', import.meta.url), JSON.stringify({
  nonSelf, missingCanon, noHf: noHf.map(r => r.url), badTargets, langMismatch, orphanSitemap: orphanSitemap.map(r => r.url), short,
}, null, 1));
