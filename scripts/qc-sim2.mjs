// Second pass: separate tool-UI boilerplate from editorial text, recompute similarity.
import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const TEXT = '/Users/luogangming/projects-b/fancyfont/seo/audit-2026-11-24/data/text';
const OUT = '/Users/luogangming/projects-b/fancyfont/seo/audit-2026-11-24/data';

const locales = { zh: [], en: [], es: [], 'pt-br': [], de: [] };
const files = readdirSync(TEXT).filter((f) => f.endsWith('.txt'));
const docs = {};
for (const f of files) {
  const slug = f.replace(/\.txt$/, '').replace(/__/g, '/');
  const raw = readFileSync(join(TEXT, f), 'utf8');
  const [head, body] = raw.split('---\n');
  const locale = /^\/(zh|es|pt-br|de)\//.test(slug.split('URL: ')[1] ?? slug) || /^(zh|es|pt-br|de)\//.test(slug) ? slug.split('/')[0] : 'en';
  const lines = body.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
  docs[slug] = { locale, lines };
  locales[locale].push(slug);
}

// line document-frequency per locale (normalized)
const norm = (l) => l.toLowerCase().replace(/\s+/g, ' ');
const df = {};
for (const [slug, d] of Object.entries(docs)) {
  const seen = new Set(d.lines.map(norm));
  for (const l of seen) df[d.locale + '|' + l] = (df[d.locale + '|' + l] || 0) + 1;
}

const shing = (lines) => {
  const s = new Set();
  const ws = lines.join(' ').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  for (let i = 0; i + 5 <= ws.length; i++) s.add(ws.slice(i, i + 5).join(' '));
  return s;
};

const results = {};
for (const [loc, slugs] of Object.entries(locales)) {
  const keep = {}, uiShare = {};
  for (const slug of slugs) {
    const d = docs[slug];
    const edit = d.lines.filter((l) => (df[loc + '|' + norm(l)] || 0) <= 2); // editorial: line appears on <=2 pages
    const ui = d.lines.length - edit.length;
    const totalWords = d.lines.join(' ').split(/\s+/).length;
    const editWords = edit.join(' ').split(/\s+/).filter(Boolean).length;
    keep[slug] = { sh: shing(edit), editWords, uiShare: totalWords ? +(1 - editWords / totalWords).toFixed(2) : 1 };
  }
  const pairs = [];
  for (let i = 0; i < slugs.length; i++) {
    for (let j = i + 1; j < slugs.length; j++) {
      const a = keep[slugs[i]], b = keep[slugs[j]];
      if (a.sh.size < 15 || b.sh.size < 15) continue;
      let inter = 0; for (const s of a.sh) if (b.sh.has(s)) inter++;
      const ab = +(inter / a.sh.size).toFixed(2), ba = +(inter / b.sh.size).toFixed(2);
      if (Math.max(ab, ba) >= 0.4) pairs.push({ a: slugs[i], b: slugs[j], ab, ba });
    }
  }
  pairs.sort((x, y) => Math.max(y.ab, y.ba) - Math.max(x.ab, x.ba));
  results[loc] = {
    uiShareTop: slugs.map((s) => ({ slug: s, uiShare: keep[s].uiShare, editWords: keep[s].editWords })).sort((x, y) => y.uiShare - x.uiShare).slice(0, 10),
    hotPairs: pairs.slice(0, 15),
    hotCount: pairs.length,
  };
}
writeFileSync(join(OUT, 'editorial-sim.json'), JSON.stringify(results, null, 1));
for (const [loc, r] of Object.entries(results)) {
  console.log(`\n=== ${loc} === hotPairs(>0.4): ${r.hotCount}`);
  console.log(r.hotPairs.slice(0, 8).map((p) => `  ${p.a} <-> ${p.b} (${Math.max(p.ab, p.ba)})`).join('\n'));
  console.log('  highest UI-share pages: ' + r.uiShareTop.slice(0, 5).map((u) => `${u.slug} ui=${Math.round(u.uiShare * 100)}% editWords=${u.editWords}`).join(' | '));
}
