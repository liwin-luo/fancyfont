// hreflang strict check v2: self-reference + true bidirectionality (T must list P back under ANY lang code)
import { readFileSync, writeFileSync } from 'node:fs';
const inv = JSON.parse(readFileSync(new URL('./inventory.json', import.meta.url)));
const BASE = 'https://fancyfont.tools';
const norm = u => { if (!u) return ''; u = u.split('?')[0].split('#')[0]; if (u !== BASE && !u.endsWith('/')) u += '/'; return u === BASE ? BASE + '/' : u; };
const byUrl = new Map(inv.map(r => [norm(r.url), r]));

const problems = { noSelfRef: [], danglingTarget: [], notReciprocal: [], noXDefault: [], badXDefault: [] };
for (const r of inv) {
  const self = norm(r.url);
  const decl = (r.hreflang ?? []);
  const targets = decl.map(h => ({ code: h.hreflang, target: norm(h.href) }));
  if (!targets.some(t => t.target === self)) problems.noSelfRef.push(self);
  const xd = targets.find(t => t.code.toLowerCase() === 'x-default');
  if (!xd) problems.noXDefault.push(self);
  else if (!byUrl.has(xd.target)) problems.badXDefault.push({ url: self, target: xd.target });
  for (const t of targets) {
    if (t.code.toLowerCase() === 'x-default') continue;
    const pageT = byUrl.get(t.target);
    if (!pageT) { problems.danglingTarget.push({ url: self, code: t.code, target: t.target }); continue; }
    const backListed = (pageT.hreflang ?? []).some(h => norm(h.href) === self);
    if (!backListed) problems.notReciprocal.push({ url: self, code: t.code, target: t.target, back: (pageT.hreflang ?? []).map(h => h.hreflang + '=' + h.href).slice(0, 8) });
  }
}
for (const [k, v] of Object.entries(problems)) console.log(`${k}: ${v.length}`, v.length ? '\n' + JSON.stringify(v.slice(0, 8), null, 1) : '');
writeFileSync(new URL('./hreflang-problems.json', import.meta.url), JSON.stringify(problems, null, 1));
