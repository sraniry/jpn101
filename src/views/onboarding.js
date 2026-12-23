import { phrases, meta, saveMeta, markKanaLesson } from '../storage.js';
import { KANA_LESSONS, openKanaLesson } from './kana.js';
import { importSeed } from './manage.js';
import { speak } from '../tts.js';
import { showView } from '../nav.js';
import { escapeHtml } from '../util.js';

// ---------- Accueil en 3 étapes (une seule fois) ----------
const GOALS = [['kyoto', '🏯', 'Vivre à Kyoto au quotidien'], ['lire', '🍜', 'Lire kanji et menus'], ['jlpt', '🎓', 'JLPT N4 fin avril'], ['tout', '🌸', 'Un peu de tout']];
const LEVELS = [['zero', 'Je pars de zéro'], ['kana', 'Je connais les kana'], ['kanji', 'J\'ai déjà quelques kanji']];
const TIMES = [[10, '10 min'], [20, '20 min'], [45, '45 min']];
const WHEN = ['Matin', 'Midi', 'Soir', 'Avant de dormir'];

// Mini-test de 20 kana (hiragana et katakana mêlés) pour valider le parcours de ceux qui savent déjà lire.
function makeTest(){
  const all = KANA_LESSONS.flatMap(l => l.items).flatMap(i => [{ jp: i.h, romaji: i.romaji }, { jp: i.k, romaji: i.romaji }]).filter(i => i.jp && i.romaji);
  const pick = [...all].sort(() => Math.random() - 0.5).slice(0, 20);
  const romajis = [...new Set(all.map(i => i.romaji))];
  const deck = pick.map(i => ({ jp: i.jp, romaji: i.romaji, choices: [i.romaji, ...romajis.filter(r => r !== i.romaji).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5) }));
  return { deck, idx: 0, right: 0, ok: false };
}

export function maybeShowOnboarding(){
  if(meta.onboarded) return;
  // Une utilisatrice existante n'a pas besoin de l'accueil : on la considère comme déjà accueillie.
  if(phrases.length > 0 || meta.lastStudyDate || Object.keys(meta.kanjiSrs || {}).length){ meta.onboarded = true; saveMeta(false); return; }
  show();
}
export function reopenOnboarding(){ show(); }

function show(){
  const box = document.getElementById('onboarding'); if(!box) return;
  const st = { step: 1, goal: meta.goal || 'kyoto', level: 'zero', minutes: meta.minutes || 20, romaji: true, when: meta.studyWhen || '', time: meta.studyTime || '' };
  box.hidden = false;
  // Le reste de la page devient inerte (clavier, lecteur d'écran) tant que l'accueil est ouvert.
  const others = [...document.body.children].filter(el => el !== box && !['SCRIPT', 'STYLE', 'LINK'].includes(el.tagName));
  others.forEach(el => { el.inert = true; el.setAttribute('aria-hidden', 'true'); });
  const prevFocus = document.activeElement;
  const close = () => { others.forEach(el => { el.inert = false; el.removeAttribute('aria-hidden'); }); box.hidden = true; box.innerHTML = ''; box.onkeydown = null; if(prevFocus && prevFocus.focus) prevFocus.focus(); };
  // Modale accessible : Échap ferme (= « Passer »), Tab reste dans la fenêtre.
  box.onkeydown = e => {
    if(e.key === 'Escape'){ meta.onboarded = true; saveMeta(); close(); return; }
    if(e.key !== 'Tab') return;
    const f = [...box.querySelectorAll('button, input')].filter(x => !x.disabled); if(!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  };
  const render = () => {
    const dots = `<div class="ob-dots" aria-hidden="true">${[1, 2, 3].map(i => `<span class="${i === Math.min(st.step, 3) ? 'on' : ''}"></span>`).join('')}</div>`;
    let body = '';
    if(st.step === 1){
      body = `<h2>Bienvenue ! 🌸</h2><p class="ob-promise">20 minutes par jour : tu lis les kana en 2 semaines et tu commandes au café en 1 mois.</p><p><b>Quel est ton objectif principal ?</b></p>
        <div class="ob-choices">${GOALS.map(([id, ic, l]) => `<button type="button" class="ob-choice ${st.goal === id ? 'on' : ''}" aria-pressed="${st.goal === id}" data-goal="${id}">${ic} ${escapeHtml(l)}</button>`).join('')}</div>`;
    } else if(st.step === 2){
      body = `<h2>Ton niveau et ton temps</h2><p><b>Où en es-tu ?</b></p>
        <div class="ob-choices">${LEVELS.map(([id, l]) => `<button type="button" class="ob-choice ${st.level === id ? 'on' : ''}" aria-pressed="${st.level === id}" data-level="${id}">${escapeHtml(l)}</button>`).join('')}</div>
        <p><b>Combien de temps par jour ?</b></p><div class="ob-choices row">${TIMES.map(([m, l]) => `<button type="button" class="ob-choice ${st.minutes === m ? 'on' : ''}" aria-pressed="${st.minutes === m}" data-min="${m}">${l}</button>`).join('')}</div>
        <p class="ob-when"><b>Quand étudieras-tu demain ?</b></p><div class="ob-choices row">${WHEN.map(w => `<button type="button" class="ob-choice ${st.when === w ? 'on' : ''}" aria-pressed="${st.when === w}" data-when="${w}">${w}</button>`).join('')}</div>
        <label class="ob-time">Heure (facultatif) <input type="time" id="obTime" value="${escapeHtml(st.time)}"></label>
        <label class="ob-check"><input type="checkbox" id="obRomaji" ${st.romaji ? 'checked' : ''}> Afficher le romaji (lettres latines) sous le japonais</label>`;
    } else if(st.step === 4){
      const T = st.test, q = T.deck[T.idx];
      if(T.idx >= T.deck.length){
        const ok = T.right >= 17;
        body = `<h2>${T.right} / ${T.deck.length}</h2><p>${ok ? '🎉 Tu lis déjà les kana : on les valide pour toi, le programme du jour passe directement aux kanji.' : '👍 Pas encore tout à fait, c\'est normal. On va commencer par les kana, tranquillement : ça se fait vite.'}</p>`;
        T.ok = ok;
      } else {
        body = `<h2>Mini-test : 20 kana</h2><p class="ob-small">${T.idx + 1} / ${T.deck.length}. Comment se lit ce kana ?</p><div class="kqc-question is-kana" style="font-size:56px;text-align:center">${escapeHtml(q.jp)}</div>
          <div class="ob-choices">${q.choices.map(c => `<button type="button" class="ob-choice" data-kc="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}</div>`;
      }
    } else {
      body = `<h2>Dernière étape</h2><p>On prépare ton espace : les phrases de base A0-A1 sont ajoutées automatiquement, rien à importer.</p>
        <p><b>Teste le son :</b> tu dois entendre une voix japonaise.</p><button type="button" class="kj-subnav-btn" id="obSound">🔊 Écouter « こんにちは »</button>
        <p class="ob-small">Pas de son ? Active le son de ton appareil ou essaie Safari. Tu pourras refaire le test plus tard.</p>
        <p class="ob-small">Tu pourras choisir une heure de rappel dans l'écran Aujourd'hui (calendrier).</p>`;
    }
    box.innerHTML = `<div class="ob-card">${dots}${body}<div class="ob-actions">${st.step > 1 ? '<button type="button" class="conv-back" id="obPrev">← Retour</button>' : '<button type="button" class="kj-link" id="obSkip">Passer</button>'}${st.step === 4 && st.test.idx < st.test.deck.length ? '' : `<button type="button" class="continue-btn" id="obNext">${st.step < 3 ? 'Suivant' : (st.step === 4 ? 'Continuer' : (st.level === 'zero' ? 'Commencer ma première leçon' : 'Suivant : test des kana'))}</button>`}</div></div>`;
    { const fb = box.querySelector('#obNext') || box.querySelector('button'); if(fb) fb.focus({ preventScroll: true }); }
    box.querySelectorAll('[data-goal]').forEach(b => b.addEventListener('click', () => { st.goal = b.dataset.goal; render(); }));
    box.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => { st.level = b.dataset.level; render(); }));
    box.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => { st.minutes = +b.dataset.min; render(); }));
    box.querySelectorAll('[data-when]').forEach(b => b.addEventListener('click', () => { st.when = st.when === b.dataset.when ? '' : b.dataset.when; render(); }));
    const ti = box.querySelector('#obTime'); if(ti) ti.addEventListener('change', () => { st.time = ti.value; });
    const ro = box.querySelector('#obRomaji'); if(ro) ro.addEventListener('change', () => { st.romaji = ro.checked; });
    const snd = box.querySelector('#obSound'); if(snd) snd.addEventListener('click', () => speak('こんにちは', 0.85));
    const prev = box.querySelector('#obPrev'); if(prev) prev.addEventListener('click', () => { st.step--; render(); });
    const skip = box.querySelector('#obSkip'); if(skip) skip.addEventListener('click', () => { meta.onboarded = true; saveMeta(); close(); });
    box.querySelectorAll('[data-kc]').forEach(b => b.addEventListener('click', () => {
      const T = st.test, q = T.deck[T.idx];
      if(b.dataset.kc === q.romaji) T.right++;
      T.idx++; render();
    }));
    const nextBtn = box.querySelector('#obNext');
    if(!nextBtn){ box.querySelector('.ob-choice')?.focus(); return; }
    nextBtn.addEventListener('click', async () => {
      if(st.step < 3){ st.step++; render(); return; }
      if(st.step === 3 && st.level !== 'zero'){ st.test = makeTest(); st.step = 4; render(); return; }
      if(st.step === 4 && st.test.ok) KANA_LESSONS.forEach((_, i) => markKanaLesson(i));
      meta.onboarded = true; meta.goal = st.goal; meta.minutes = st.minutes; meta.level = st.level; meta.studyWhen = st.when; meta.studyTime = st.time;
      if(st.level !== 'zero' && st.test && st.test.ok) meta.kanjiPhase = 'kanji';   // test raté : on garde les radicaux d'abord
      meta.romajiPrefs = Object.assign({ pages: {}, sections: {}, words: {} }, meta.romajiPrefs || {}, { global: st.romaji });
      await saveMeta();
      await importSeed(['A0', 'A1']);
      close(); window.dispatchEvent(new CustomEvent('nihongo:changed'));
      if(st.level === 'zero' || (st.test && !st.test.ok)){ openKanaLesson(0); showView('kana'); }   // directement la leçon 1, sans chercher
      else showView('today');
    });
    box.querySelector('#obNext').focus();
  };
  render();
}
