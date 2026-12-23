// Score prévisionnel N4 : moyenne pondérée des derniers examens blancs, sur l'échelle réelle (180 points).
import { getExamHistory } from './storage.js';

export const N4_PASS = { total: 90, language: 38, listening: 19 };

export function predictN4(){
  const ex = getExamHistory().filter(r => r.level === 'N4' && r.scores).slice(-3);
  if(!ex.length) return { ok: false, n: 0 };
  // Poids croissants : le dernier examen compte le plus.
  const w = ex.map((_, i) => i + 1), W = w.reduce((a, b) => a + b, 0);
  const avg = f => ex.reduce((s, r, i) => s + f(r) * w[i], 0) / W;
  const language = Math.round(avg(r => (r.scores.Vocabulaire ? r.scores.Vocabulaire.score60 : 0) + (r.scores.Grammaire ? r.scores.Grammaire.score60 : 0)));
  const listening = Math.round(avg(r => (r.scores.Oral ? r.scores.Oral.score60 : 0)));
  const total = language + listening;
  const rd = ex.filter(r => r.reading && r.reading.total);
  const reading = rd.length ? Math.round(rd.reduce((s, r) => s + r.reading.correct / r.reading.total, 0) / rd.length * 100) : null;
  const okAll = total >= N4_PASS.total && language >= N4_PASS.language && listening >= N4_PASS.listening;
  const margin = total >= N4_PASS.total + 10 && language >= N4_PASS.language + 8 && listening >= N4_PASS.listening + 5;
  const verdict = okAll && margin ? 'prêt' : (okAll || total >= N4_PASS.total - 10 ? 'en bonne voie' : 'insuffisant');
  return { ok: true, n: ex.length, language, listening, total, reading, verdict, weak: listening < N4_PASS.listening + 5 ? 'écoute' : (language < N4_PASS.language + 8 ? 'langue' : null) };
}

export function predictChip(){
  const p = predictN4();
  return p.ok ? `Prévision N4 : ${p.total}/180 · ${p.verdict}` : 'Prévision N4 : fais un examen blanc';
}

export function predictCardHtml(){
  const p = predictN4();
  if(!p.ok) return `<div class="pred-card pred-empty"><span class="pred-tag">Score prévisionnel N4</span><b>Pas assez de données</b><p>Fais un premier examen blanc N4 (onglet Apprendre, Examen JLPT) : ta prévision apparaît ici. Réussite : 90/180, au moins 38/120 en langue et lecture, et 19/60 en écoute.</p></div>`;
  const pct = (v, max) => Math.max(2, Math.round(v / max * 100));
  const cls = p.verdict === 'prêt' ? 'is-ready' : (p.verdict === 'en bonne voie' ? 'is-ontrack' : 'is-low');
  return `<div class="pred-card ${cls}"><div class="pred-head"><div><span class="pred-tag">Score prévisionnel N4</span><b class="pred-total">${p.total}<small>/180</small></b></div><span class="pred-verdict">${p.verdict}</span></div>
    <div class="pred-row"><span>Langue et lecture</span><div class="pred-bar"><span style="width:${pct(p.language, 120)}%"></span><i style="left:${Math.round(N4_PASS.language / 120 * 100)}%" title="minimum 38"></i></div><em>${p.language}/120</em></div>
    <div class="pred-row pred-listen"><span>Écoute</span><div class="pred-bar"><span style="width:${pct(p.listening, 60)}%"></span><i style="left:${Math.round(N4_PASS.listening / 60 * 100)}%" title="minimum 19"></i></div><em>${p.listening}/60</em></div>
    ${p.reading !== null ? `<div class="pred-note">Lecture : ${p.reading} % de bonnes réponses.</div>` : ''}
    <p class="pred-note">Basé sur ${p.n} examen${p.n > 1 ? 's' : ''} blanc${p.n > 1 ? 's' : ''}. Le trait marque le minimum à atteindre ; ${p.weak ? `ton point faible : <b>${p.weak}</b>.` : 'tu as de la marge partout.'} Estimation, pas une garantie.</p></div>`;
}
