// hreflang graph check: bidirectionality, self-reference, x-default targets
import { readFileSync } from 'node:fs';
const inv = JSON.parse(readFileSync(new URL('./inventory.json', import.meta.url)));
const BASE = 'https://fancyfont.tools';
const norm = u => { if (!u) return ''; u = u.split('?')[0].split('#')[0]; if (!u.endsWith('/') && u !== BASE) u += '/'; return u; };
const byUrl = new Map(inv.map(r => [norm(r.url), r]));

let asym = 0, noSelfRef = 0, xDefaultIssues = [];
for (const r of inv) {
  const self = norm(r.url);
  const decl = new Map((r.hreflang ?? []).map(h => [h.hreflang.toLowerCase(), norm(h.href)]));
  if (!decl.has(self.toLowerCase())) { noSelfRef++; console.log('NO SELF-REF:', self); }
  const xd = decl.get('x-default');
  if (!xd) xDefaultIssues.push({ url: self, why: 'no x-default' });
  else if (!byUrl.has(xd) ) xDefaultIssues.push({ url: self, why: 'x-default not 200: ' + xd });
  for (const [lang, target] of decl) {
    if (lang === 'x-default') continue;
    const t = byUrl.get(target);
    if (!t) continue; // already counted earlier
    const tDecl = new Map((t.hreflang ?? []).map(h => [h.hreflang.toLowerCase(), norm(h.href)]));
    if (tDecl.get(lang) !== self) { asym++; console.log(`ASYM: ${self} declares ${lang}=${target}, but that page declares ${lang}=${tDecl.get(lang) ?? 'NOTHING'}`); }
  }
}
console.log(`\nasymmetric: ${asym}, no-self-ref: ${noSelfRef}`);
console.log('x-default issues:', xDefaultIssues.length, JSON.stringify(xDefaultIssues.slice(0, 10)));

// sample: what does x-default point to per cluster type?
const samples = {};
for (const r of inv) {
  const sig = (r.hreflang ?? []).map(h => h.hreflang).sort().join(',');
  if (!samples[sig]) samples[sig] = { count: 0, exampleUrl: r.url, xdefault: (r.hreflang ?? []).find(h => h.hreflang.toLowerCase() === 'x-default')?.href, example: r.hreflang };
  samples[sig].count++;
}
console.log('\n== hreflang set samples ==');
console.log(JSON.stringify(samples, null, 1).slice(0, 3500));
