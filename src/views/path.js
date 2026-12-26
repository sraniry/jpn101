import { phrases, meta, getConvDone, getQuizStats } from '../storage.js';
import { kanaPathState } from './kana.js';
import { kanjiTodayStatus } from './kanji.js';
import { CONVERSATIONS, CORE_SET } from '../../data/phrases.js';
import { LESSONS, LESSONS_N4 } from '../../data/lessons.js';
import { showView } from '../nav.js';
import { escapeHtml } from '../util.js';
import { ico, icon } from '../icons.js';
import { predictCardHtml } from '../predict.js';
import { BLOCKS, blockState, blockPct, daysLeft, fmtDay, img, GOAL_DATE } from '../goal.js';

// ---------- Mon parcours : la carte du chemin, avec « tu es ici » ----------
// Pas de verrou : on peut toujours passer à la suite. Chaque étape a un critère clair.
const GOALS = { kyoto: 'Vivre à Kyoto au quotidien', lire: 'Lire kanji et menus', jlpt: 'JLPT N4 fin avril', tout: 'Un peu de tout' };

export function pathSteps(){
  const k = kanaPathState(), kj = kanjiTodayStatus();
  const S = meta.kanjiSrs || {};
  const radKnown = Object.keys(S).filter(x => x.startsWith('r:')).length;
  const kanjiKnown = Object.keys(S).filter(x => !x.startsWith('r:')).length;
  const lessonsDoneIds = meta.lessonsDone || [];
  const lessons = LESSONS.filter(l => lessonsDoneIds.includes(l.id)).length;
  const lessonsN4 = LESSONS_N4.filter(l => lessonsDoneIds.includes(l.id)).length;
  const begin = CONVERSATIONS.filter(c => c.id && c.id.startsWith('b-'));
  const convDone = getConvDone().filter(id => id.startsWith('b-')).length;
  const survival = phrases.filter(p => CORE_SET.has(p.jp) && p.reps > 0).length;
  const survivalTotal = Math.min(30, CORE_SET.size || 30);
  const readTries = getQuizStats('menus').length + getQuizStats('menus-guess').length;
  return [
    { id: 'kana', icon: 'あ', title: 'Lire les kana', goal: 'Tu lis hiragana et katakana sans hésiter.', crit: '12 leçons validées', done: k.done, total: k.total, min: '10 min/jour', view: 'kana' },
    { id: 'survie', icon: '🙏', title: 'Phrases de survie', goal: 'Bonjour, merci, s\'il vous plaît, « c\'est combien ? ».', crit: `${survivalTotal} phrases essentielles apprises`, done: Math.min(survival, survivalTotal), total: survivalTotal, min: '5 min/jour', view: 'review' },
    { id: 'parler', icon: '💬', title: 'Parler au café, au resto, en ville', goal: 'Tu commandes et tu poses des questions.', crit: 'Dialogues débutants terminés', done: convDone, total: begin.length || 18, min: '1 à 2 par jour', view: 'conversation' },
    { id: 'briques', icon: '🧱', title: 'Les briques : radicaux de base', goal: 'Tu reconnais les 51 briques qui composent les kanji.', crit: '51 radicaux vus', done: Math.min(51, Object.keys(S).filter(x => x.startsWith('r:')).length), total: 51, min: '8 par jour', view: 'kanji' },
    { id: 'gram', icon: '📘', title: 'Grammaire de base', goal: 'こそあど, mots interrogatifs, は/が, particules, て-form…', crit: LESSONS.length + ' leçons courtes', done: lessons, total: LESSONS.length, min: '1 leçon par jour', view: 'lessons' },
    { id: 'k100', icon: '漢', title: '100 premiers kanji', goal: 'Tu débloques « Mots que tu sais lire ».', crit: '100 kanji appris', done: Math.min(100, kanjiKnown), total: 100, min: '6 par jour', view: 'kanji' },
    { id: 'lire', icon: '🍜', title: 'Lire une carte, un panneau', goal: 'Tu lis un menu de ramen et un panneau de gare.', crit: '5 défis ou quiz de menus', done: Math.min(5, readTries), total: 5, min: '5 min/jour', view: 'menus' },
    { id: 'k296', icon: '📖', title: '296 kanji : niveau N5 + N4', goal: 'Les kanji des examens JLPT N5 et N4.', crit: '296 kanji appris', done: Math.min(296, kanjiKnown), total: 296, min: '6 par jour', view: 'kanji' },
    { id: 'gram4', icon: '📗', title: 'Grammaire N4', goal: 'Potentiel, conditions, passif, causatif, keigo de base…', crit: LESSONS_N4.length + ' leçons N4', done: lessonsN4, total: LESSONS_N4.length, min: '1 leçon par jour', view: 'lessons' },
    { id: 'k2136', icon: '🏯', title: 'Les 2136 kanji', goal: 'Tout le japonais courant écrit.', crit: '2136 kanji appris', done: kanjiKnown, total: 2136, min: 'un an à 6/jour', view: 'kanji' },
  ];
}

export function renderPath(){
  const area = document.getElementById('pathArea');
  const steps = pathSteps();
  const cur = steps.findIndex(s => s.done < s.total);
  const goal = GOALS[meta.goal] || null;
  const pct = s => Math.round((s.done / s.total) * 100);

  let html = `<div class="hub-intro"><h2>Mon parcours</h2><p>${goal ? `Objectif : <b>${escapeHtml(goal)}</b>. ` : ''}Chemin dans l'ordre conseillé — rien n'est verrouillé.</p></div>`;

  const dl = daysLeft();
  html += `<div class="route"><div class="route-head"><div><span class="route-tag">Objectif</span><h3>JLPT N4 · ${fmtDay(GOAL_DATE)} 2027</h3></div><div class="route-days"><b>${dl}</b><span>jours</span></div></div>`;
  BLOCKS.forEach((b, i) => {
    const st = blockState(b), p = st === 'done' ? 100 : (st === 'now' ? blockPct(b) : 0);
    html += `<div class="route-stop rs-${st}" style="--ph:url(${img(b.img)})"><div class="rs-n">${st === 'done' ? '✓' : i + 1}</div>
      <div class="rs-txt"><small>${escapeHtml(b.place)} · ${fmtDay(b.from)}&nbsp;→&nbsp;${fmtDay(b.to)}</small><b>${escapeHtml(b.title)}</b><span>${escapeHtml(b.plan)}</span>
      <div class="hp-bar"><span style="width:${Math.max(st === 'next' ? 0 : 3, p)}%"></span></div></div></div>`;
  });
  html += `</div>${predictCardHtml()}<h3 class="route-sub">Les étapes à cocher</h3><div class="path-map">`;
  steps.forEach((s, i) => {
    const state = s.done >= s.total ? 'done' : (i === cur ? 'now' : (s.done > 0 ? 'part' : 'next'));
    const p = pct(s);
    const isLast = i === steps.length - 1;
    html += `<div class="pm-row pm-${state}" data-go="${s.view}">
      <div class="pm-left">
        <div class="pm-circle" aria-hidden="true">${state === 'done' ? icon('check-circle') : ico(s.icon)}</div>
        ${isLast ? '' : `<div class="pm-line"></div>`}
      </div>
      <div class="pm-info">
        ${state === 'now' ? `<span class="pm-here-tag">📍 Tu es ici</span>` : ''}
        <b class="pm-title">${escapeHtml(s.title)}</b>
        <span class="pm-goal">${escapeHtml(s.goal)}</span>
        ${state !== 'next' ? `<div class="pm-bar-wrap"><div class="pm-bar-fill" style="width:${p}%"></div></div>` : ''}
        <span class="pm-sub">${state === 'done' ? '✓ Terminé' : `${s.done}/${s.total} · ${escapeHtml(s.min)}`}</span>
        ${state === 'now' ? `<button type="button" class="pm-go-btn" data-go="${s.view}">Continuer →</button>` : ''}
      </div>
    </div>`;
  });
  html += `</div>`;
  html += `<p class="hub-foot">Si une étape te bloque, passe à la suivante : c'est normal.</p>`;

  area.innerHTML = html;
  area.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    showView(b.dataset.go);
  }));
  area.querySelectorAll('.pm-row').forEach(row => row.addEventListener('click', () => showView(row.dataset.go)));
}
