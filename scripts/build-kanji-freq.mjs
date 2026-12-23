// Génère data/kanji-freq.js : pour chaque kanji, combien de mots courants de l'appli
// (data/kanji-words.js) utilisent chacune de ses lectures. Lancer : node scripts/build-kanji-freq.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const { KANJI_DECK: D } = await import(root + 'data/kanji-joyo.js');
const { KANJI_WORDS: W } = await import(root + 'data/kanji-words.js');
const strip = r => r.replace(/\([^)]*\)/g, '');
const isK = c => /[\u4e00-\u9fff]/.test(c);
const VO = { か:'が', き:'ぎ', く:'ぐ', け:'げ', こ:'ご', さ:'ざ', し:'じ', す:'ず', せ:'ぜ', そ:'ぞ', た:'だ', ち:'ぢ', つ:'づ', て:'で', と:'ど', は:'ば', ひ:'び', ふ:'ぶ', へ:'べ', ほ:'ぼ' };
const HA = { は:'ぱ', ひ:'ぴ', ふ:'ぷ', へ:'ぺ', ほ:'ぽ' };
function variants(r, idx){
  const s = new Set([r]);
  if(idx > 0){ if(VO[r[0]]) s.add(VO[r[0]] + r.slice(1)); if(HA[r[0]]) s.add(HA[r[0]] + r.slice(1)); }
  for(const v of [...s]) if(/[つくきち]$/.test(v) && v.length >= 2) s.add(v.slice(0, -1) + 'っ');
  return [...s];
}
const BY = new Map(D.map(d => [d.k, d]));
function cands(k){
  const d = BY.get(k); if(!d) return null; const out = [];
  (d.on || []).forEach(r => out.push({ r: strip(r), t: 'on' }));
  (d.kun || []).forEach(r => out.push({ r: strip(r), t: 'kun' }));
  return out.filter(c => c.r);
}
function align(jp, kana){
  const chars = [...jp];
  function go(i, p, acc){
    if(i === chars.length) return p === kana.length ? acc : null;
    let c = chars[i], rep = false;
    if(c === '々'){ c = chars[i - 1]; rep = true; }
    else if(!isK(c)){
      const h = c.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 0x60));
      return (c === 'ー' || kana[p] === h) ? go(i + 1, p + 1, acc) : null;
    }
    const cs = cands(c); if(!cs) return null;
    for(const cd of cs) for(const v of variants(cd.r, rep ? 1 : i)){
      if(v.length && kana.startsWith(v, p)){
        const r = go(i + 1, p + v.length, rep ? acc : [...acc, { k: c, t: cd.t, r: cd.r }]);
        if(r) return r;
      }
    }
    return null;
  }
  return go(0, 0, []);
}
const stats = new Map(); let ok = 0, tot = 0;
for(const w of W){
  if(![...w.jp].some(isK)) continue; tot++;
  const a = align(w.jp, w.kana); if(!a) continue; ok++;
  for(const x of a){
    const m = stats.get(x.k) || stats.set(x.k, new Map()).get(x.k);
    const key = x.t + '|' + x.r; m.set(key, (m.get(key) || 0) + 1);
  }
}
const out = {};
for(const [k, m] of stats){
  out[k] = [...m].map(([key, n]) => { const [t, r] = key.split('|'); return [t, r, n]; }).sort((a, b) => b[2] - a[2]).slice(0, 8);
}
writeFileSync(root + 'data/kanji-freq.js',
  '// Fréquence des lectures de chaque kanji dans les mots courants de l\'appli (data/kanji-words.js).\n' +
  '// Généré par scripts/build-kanji-freq.mjs : [type, lecture, nombre de mots]. Ne pas éditer à la main.\n' +
  'export const KANJI_FREQ = ' + JSON.stringify(out) + ';\n');
console.log(`mots alignés ${ok}/${tot} ; kanji couverts ${Object.keys(out).length}`);
