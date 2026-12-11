// STEP 7: content uniqueness sampling across same-template pages (5-gram Jaccard + shared long-line ratio)
const PAGES = [
  'cool-font-generator/', 'elegant-font-generator/', 'dark-font-generator/', 'heart-font-generator/',
  'coquette-font-generator/', 'chicano-font-generator/', 'preppy-font-generator/', 'crazy-font-generator/',
  'fortnite-name-generator/', 'pubg-name-generator/', 'cod-name-generator/', 'berry-avenue-fonts/',
  'star-symbols/', 'symbols/', 'font-changer/', 'small-fonts/', 'fancy-text-editor/', 'christmas-fonts/',
];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0 Safari/537.36';
const texts = {};
for (const p of PAGES) {
  try {
    const html = await (await fetch('https://fancyfont.tools/' + p, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000) })).text();
    const body = html.match(/<body[\s\S]*?<\/body>/i)?.[0] ?? '';
    // strip scripts/nav/footer boilerplate-ish: crude but consistent
    const t = body
      .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, '\n').replace(/&[a-z]+;/gi, ' ')
      .split('\n').map(s => s.replace(/\s+/g, ' ').trim())
      .filter(s => s.length > 25); // keep substantive lines only
    texts[p] = { lines: t, words: t.join(' ').split(' ').length, set5: new Set() };
    const w = texts[p].lines.join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/);
    for (let i = 0; i + 5 <= w.length; i++) texts[p].set5.add(w.slice(i, i + 5).join(' '));
  } catch (e) { texts[p] = { error: String(e).slice(0, 80) }; }
}
console.log('== page word counts (substantive lines) ==');
for (const p of PAGES) console.log(p.padEnd(32), texts[p].error ?? (texts[p].words + ' words, ' + texts[p].set5.size + ' 5-grams'));
console.log('\n== pairwise similarity (5-gram Jaccard) > 0.15 ==');
const keys = PAGES.filter(p => texts[p].set5);
for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
  const a = texts[keys[i]].set5, b = texts[keys[j]].set5;
  let inter = 0; for (const x of a) if (b.has(x)) inter++;
  const jac = inter / (a.size + b.size - inter);
  if (jac > 0.15) console.log(keys[i].padEnd(30), keys[j].padEnd(30), 'jaccard=' + jac.toFixed(3));
}
// also exact shared long lines between pairs
console.log('\n== shared identical long lines (sample pairs of same template) ==');
function sharedLines(a, b) { const S = new Set(texts[b].lines); return texts[a].lines.filter(l => S.has(l)); }
for (const [a, b] of [['cool-font-generator/', 'elegant-font-generator/'], ['fortnite-name-generator/', 'cod-name-generator/'], ['star-symbols/', 'symbols/']]) {
  const s = sharedLines(a, b);
  console.log(`--- ${a} vs ${b}: ${s.length} identical long lines`);
  console.log(s.slice(0, 6).map(x => '   |' + x.slice(0, 90)).join('\n'));
}
