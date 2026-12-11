// STEP 8: click depth from homepage via internal link graph (from crawl)
import { readFileSync } from 'node:fs';
const inv = JSON.parse(readFileSync(new URL('./inventory.json', import.meta.url)));
const BASE = 'https://fancyfont.tools';
const norm = u => { u = u.split('?')[0].split('#')[0]; if (u === BASE) u = BASE + '/'; if (!u.endsWith('/')) u += '/'; return u; };
const out = new Map(inv.map(r => [norm(r.url), new Set((r.outlinks ?? []).map(norm))]));
// BFS from homepage
const depth = new Map([[BASE + '/', 0]]);
const q = [BASE + '/'];
while (q.length) {
  const cur = q.shift();
  for (const nxt of out.get(cur) ?? []) if (!depth.has(nxt)) { depth.set(nxt, depth.get(cur) + 1); q.push(nxt); }
}
const reachable = inv.map(r => ({ url: r.url, depth: depth.get(norm(r.url)) ?? -1 }));
const unreach = reachable.filter(r => r.depth < 0);
console.log('unreachable from homepage:', unreach.length);
console.log(unreach.map(r => r.url).slice(0, 30));
const dist = {};
for (const r of reachable) if (r.depth >= 0) dist[r.depth] = (dist[r.depth] ?? 0) + 1;
console.log('depth distribution:', JSON.stringify(dist));
console.log('deepest pages:');
console.log(reachable.filter(r => r.depth >= 4).map(r => `  d=${r.depth} ${r.url}`).slice(0, 25).join('\n'));
// cross-language inlink balance: do zh pages get inlinks from zh pages?
const langOf = u => { const p = u.replace(BASE, ''); const s = p.split('/')[1]; return ['es','de','pt-br','zh'].includes(s) ? s : 'en'; };
const inFrom = new Map();
for (const r of inv) for (const l of r.outlinks ?? []) {
  const t = norm(l); const key = t;
  if (!inFrom.has(key)) inFrom.set(key, new Set());
  inFrom.get(key).add(langOf(norm(r.url)));
}
console.log('\n== cross-language link support sample (page: languages linking to it) ==');
const sample = ['https://fancyfont.tools/zh/', 'https://fancyfont.tools/zh/small-fonts/', 'https://fancyfont.tools/es/', 'https://fancyfont.tools/de/styles/', 'https://fancyfont.tools/pt-br/'];
for (const u of sample) console.log(u.replace(BASE, ''), '<-', [...(inFrom.get(u) ?? [])].join(','));
