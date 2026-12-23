import { showView } from '../nav.js';
import { N5_KANJI, N5_KANJI_ALL, N5_VOCAB, N5_VOCAB_ALL, N5_GRAMMAR, N5_GRAMMAR_QUIZ } from '../../data/jlpt-n5.js';
import { N4_KANJI } from '../../data/jlpt-n4.js';
import { N4_VOCAB, N4_VOCAB_ALL } from '../../data/jlpt-n4-vocab.js';
import { N4_GRAMMAR, N4_GRAMMAR_QUIZ } from '../../data/jlpt-n4-grammar.js';
import { N4_LISTENING } from '../../data/jlpt-n4-listening.js';
import { N4_LISTENING_EXTRA } from '../../data/jlpt-n4-listening-extra.js';
import { READING_TEXTS_N4 } from '../../data/reading-texts-n4.js';
import { PIEGES } from '../../data/jlpt-pieges.js';
import { KANJI_SENTENCES } from '../../data/jlpt-kanji-sentences.js';
import { KANJI_RADICALS } from '../../data/kanji-radicals.js';
import { CONVERSATIONS } from '../../data/phrases.js';
import { phrases, newCard, savePhrases, existingKeySet, cardKey, registerStudyActivity,
         getExamHistory, addExamRecord, addQuizStat, bestQuizScore, getQuizStats, recordAnswer, meta, saveMeta } from '../storage.js';

// Tirage sans remise : un sac d'identifiants stocké dans meta, rempli à nouveau quand il se vide.
const N4_LISTEN_ALL = [...N4_LISTENING, ...N4_LISTENING_EXTRA];
function drawN4Listening(n){
  const byId = new Map(N4_LISTEN_ALL.map(i => [i.id, i]));
  let bag = (meta.n4ListenBag || []).filter(id => byId.has(id));
  const out = [];
  while(out.length < n){
    if(!bag.length) bag = shuffle(N4_LISTEN_ALL.map(i => i.id)).filter(id => !out.includes(id));
    out.push(bag.shift());
  }
  meta.n4ListenBag = bag; saveMeta(false);
  return out.map(id => byId.get(id));
}

// Journal d'erreurs : une ligne par question de quiz JLPT (réussite ou faute).
function logJlpt(key, ok, q, good, choices, explain, chosen, say){
  try{ recordAnswer('jlpt', String(key).slice(0, 80), ok, { q: String(q).slice(0, 200), ok: good, choices: choices || [good], explain: String(explain || '').replace(/<[^>]*>/g, ''), say: say || '', chosen: ok ? '' : (chosen || '') }); }catch(e){}
}
import { refreshCounters } from '../main.js';
import { speak, speakSequence } from '../tts.js';
import { celebrate, quizLine } from '../encouragement.js';
import { celebrateNewBadges } from '../badges.js';
import { escapeHtml, escapeRj, rjMark, kanaToRomaji, annotateFurigana } from '../util.js';

// ---------- JLPT N5 : kanji, vocabulaire, grammaire, quiz, conseils, examen blanc, historique ----------
// Règle globale : aucun caractère japonais affiché seul sans sa lecture romaji juste en dessous —
// sauf le kanji/particule dont la lecture EST la réponse cherchée (sinon le quiz n'a plus de sens),
// révélée après la réponse comme partout ailleurs dans l'app.

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

// Mélange choices et choicesRomaji ensemble (même permutation) — les données de grammaire
// listent toujours la bonne réponse en premier, il ne faut jamais l'afficher telle quelle.
function shuffleChoicePair(choices, choicesRomaji){
  const idx = shuffle(choices.map((_,i)=>i));
  return { choices: idx.map(i=>choices[i]), choicesRomaji: choicesRomaji ? idx.map(i=>choicesRomaji[i]) : null };
}

let quizState = null;
let examState = null;
let jlptLevel = 'N5';
export function setJlptLevel(level){ jlptLevel = level; }

// Tout ce qui change d'un niveau à l'autre. Formats d'examen : JEES (N4 = 25 + 55 + 35 min, réussite à 90/180).
const LEVELS = {
  N5: { kanjiAll:N5_KANJI_ALL, vocab:N5_VOCAB, vocabAll:N5_VOCAB_ALL, grammar:N5_GRAMMAR, gquiz:N5_GRAMMAR_QUIZ,
        quizStat:'jlpt', minutes:{ Vocabulaire:25, Grammaire:50, Oral:30 }, passTotal:80 },
  N4: { kanjiAll:N4_KANJI.flatMap(g=>g.items), vocab:N4_VOCAB, vocabAll:N4_VOCAB_ALL, grammar:N4_GRAMMAR, gquiz:N4_GRAMMAR_QUIZ,
        quizStat:'jlpt-n4', minutes:{ Vocabulaire:25, Grammaire:55, Oral:35 }, passTotal:90 },
};
const L = () => LEVELS[jlptLevel];

// ---------- Historique des examens blancs ----------
// Stocké dans meta (via storage.js) : il suit ainsi l'export JSON et la synchro cloud,
// contrairement à l'ancienne clé localStorage isolée.
function loadHistory(){ return getExamHistory().filter(r => (r.level || 'N5') === jlptLevel); }
function saveHistoryRecord(record){ addExamRecord(record); }
// Catégorie la plus faible sur l'ensemble de l'historique (pour Conseils + Historique)
function weakCategory(){
  const h = loadHistory();
  if(h.length === 0) return null;
  const totals = {};
  h.forEach(r=>{
    Object.entries(r.scores).forEach(([cat, s])=>{
      totals[cat] = totals[cat] || { correct:0, total:0 };
      totals[cat].correct += s.correct; totals[cat].total += s.total;
    });
  });
  let worst = null;
  Object.entries(totals).forEach(([cat, s])=>{
    if(s.total === 0) return;
    const ratio = s.correct / s.total;
    if(!worst || ratio < worst.ratio) worst = { cat, ratio, ...s };
  });
  return worst;
}

export function renderJlpt(){
  const area = document.getElementById('jlptArea');
  if(examState && examState.timerId) clearInterval(examState.timerId);
  quizState = null; examState = null; kanjiSensQuiz = null; n4Listen = null; piegesQuiz = null;
  const lv = L();
  const intro = jlptLevel === 'N5'
    ? `Préparation <b>JLPT N5</b> : les ${lv.kanjiAll.length} kanji officiels, ~${lv.vocabAll.length} mots essentiels, les ${lv.grammar.length} structures testées, un quiz rapide et un examen blanc complet.`
    : `Préparation <b>JLPT N4</b> : ${lv.kanjiAll.length} kanji, ~${lv.vocabAll.length} mots et ${lv.grammar.length} structures <b>en plus</b> du N5 (aucun doublon), un quiz rapide et un examen blanc au format N4.`;
  area.innerHTML = `
    <div class="jlpt-level-switch">
      <button class="jlpt-level-btn ${jlptLevel==='N5'?'active':''}" data-level="N5">N5</button>
      <button class="jlpt-level-btn ${jlptLevel==='N4'?'active':''}" data-level="N4">N4</button>
    </div>
    <div class="skills-intro">${intro}</div>
    <div class="kana-tabs" id="jlpt-tabs">
      <button class="kana-tab active" data-tab="kanji">漢字 Kanji</button>
      ${jlptLevel === 'N5' ? '<button class="kana-tab" data-tab="radicals">🧩 Radicaux</button>' : ''}
      <button class="kana-tab" data-tab="vocab">📖 Vocabulaire</button>
      <button class="kana-tab" data-tab="grammar">📐 Grammaire</button>
      ${jlptLevel === 'N4' ? '<button class="kana-tab" data-tab="listen">🎧 Écoute</button>' : ''}
      <button class="kana-tab" data-tab="pieges">⚠️ Pièges &amp; annales</button>
      <button class="kana-tab" data-tab="quiz">🎯 Quiz rapide</button>
      <button class="kana-tab" data-tab="exam">📝 Examen blanc</button>
      <button class="kana-tab" data-tab="tips">💡 Conseils</button>
      <button class="kana-tab" data-tab="history">📊 Historique</button>
    </div>
    <div id="jlpt-panel"></div>
  `;
  area.querySelectorAll('.jlpt-level-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(btn.dataset.level === jlptLevel) return;
      jlptLevel = btn.dataset.level;
      renderJlpt();
    });
  });
  area.querySelectorAll('#jlpt-tabs .kana-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      area.querySelectorAll('#jlpt-tabs .kana-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      quizState = null; kanjiSensQuiz = null; n4Listen = null; piegesQuiz = null;
      if(examState && examState.timerId) clearInterval(examState.timerId);
      examState = null;
      renderPanel(tab.dataset.tab);
    });
  });
  renderPanel('kanji');
}

function renderPanel(tab){
  const panel = document.getElementById('jlpt-panel');
  if(tab==='kanji') (jlptLevel === 'N4' ? renderN4KanjiPanel : renderKanjiPanel)(panel);
  else if(tab==='radicals') renderRadicalsPanel(panel);
  else if(tab==='vocab') renderVocabPanel(panel);
  else if(tab==='grammar') renderGrammarPanel(panel);
  else if(tab==='listen') renderN4ListeningPanel(panel);
  else if(tab==='pieges') renderPiegesPanel(panel);
  else if(tab==='quiz') renderQuizSetup(panel);
  else if(tab==='exam') renderExamSetup(panel);
  else if(tab==='tips') renderTipsPanel(panel);
  else if(tab==='history') renderHistoryPanel(panel);
}

// État persistant du bouton de groupe : reflète ce qui est RÉELLEMENT dans les révisions
// plutôt qu'une confirmation transitoire qui redevient muette après 2 secondes.
function groupAddLabel(items, makeCard){
  const existing = existingKeySet();
  const addedCount = items.filter(it => { const c = makeCard(it); return existing.has(cardKey(c.jp, c.romaji)); }).length;
  if(addedCount === 0) return { label:'+ Ajouter à mes révisions', state:'none' };
  if(addedCount === items.length) return { label:'✓ Déjà dans tes révisions', state:'all' };
  return { label:`+ Ajouter le reste (${items.length-addedCount})`, state:'partial' };
}

// Branche les boutons « + Ajouter à mes révisions » d'un panneau (kanji ou vocab).
// rerenderFn reconstruit le panneau après l'ajout pour que le bouton affiche l'état durable.
function wireAddButtons(panel, groups, makeCard, rerenderFn){
  panel.querySelectorAll('.jlpt-add').forEach(b=>{
    b.addEventListener('click', async e=>{
      e.stopPropagation();
      const g = groups[parseInt(b.dataset.group,10)];
      const existing = existingKeySet(); let added = 0;
      g.items.forEach(it=>{
        const card = makeCard(it);
        const key = cardKey(card.jp, card.romaji);
        if(existing.has(key)) return;
        phrases.push(card); existing.add(key); added++;
      });
      if(added>0) await savePhrases();
      refreshCounters();
      rerenderFn();
    });
  });
}

// ---------- 6a. Kanji ----------
// Vue unique des kanji de l'app : l'onglet Alphabet renvoie ici plutôt que d'exposer un
// second jeu (ses 79 caractères étaient tous inclus dans ces 103, avec moins d'information).
let kanjiSensQuiz = null;

// La lecture stockée dans la carte doit être du romaji latin : c'est la béquille de lecture.
// Y mettre les kana bruts (イチ / ひと(つ)) remplaçait l'aide par du japonais supplémentaire.
function kanjiMakeCard(it){
  const parts = [it.on, it.kun].filter(r => r && r !== '—').map(kanaToRomaji);
  return newCard(it.k, parts.join(' / '), it.fr, it.ex + (it.mnemo ? ' · 💡 '+it.mnemo : ''), 'kanji', 'N5');
}

function renderKanjiPanel(panel){
  if(kanjiSensQuiz && kanjiSensQuiz.level === 'N5'){ renderKanjiSensQuiz(panel); return; }
  let html = `
    <div class="onkun-explain">
      <h4 class="kana-table-title" style="margin-top:0;">🤔 Pourquoi un même kanji se lit différemment ?</h4>
      <p>Chaque kanji porte <b>deux types de lecture</b>, jamais utilisées en même temps :</p>
      <ul class="onkun-list">
        <li><b>音 On'yomi</b> (katakana ci-dessous) — lecture importée du chinois il y a des siècles. S'utilise quand le kanji est <b>combiné avec un autre kanji</b> pour former un mot composé.</li>
        <li><b>訓 Kun'yomi</b> (hiragana ci-dessous) — lecture japonaise d'origine. S'utilise quand le kanji est <b>seul</b>, ou suivi de hiragana (okurigana).</li>
      </ul>
      <div class="onkun-example">
        <b>日</b> (jour/soleil) : seul avec un okurigana → <span class="jpchunk">日</span>が出る <span class="romaji-sm">(hi ga deru — le soleil se lève, lecture kun ひ)</span>. Combiné à un autre kanji → 毎<span class="jpchunk">日</span> <span class="romaji-sm">(mainichi — tous les jours, lecture on にち)</span>.
      </div>
      <p class="onkun-tip">💡 Astuce qui marche presque toujours : <b>seul → kun'yomi, en groupe de kanji → on'yomi.</b> Pas la peine de mémoriser les deux d'un coup — laisse le contexte (mot seul ou composé) te guider.</p>
    </div>
    <div class="kana-rule-note"><b>${N5_KANJI_ALL.length} kanji officiels N5.</b> Romaji entre parenthèses pour chaque lecture. Touche un kanji pour l'entendre. 💡 = astuce mnémotechnique, 🧩 = radicaux, 📝 = phrase d'usage courante.</div>
    <button class="continue-btn" id="kanjiSensStart" style="margin-bottom:14px;">🎯 Quiz : kanji → sens (20 questions)</button>`;
  N5_KANJI.forEach((g, gi)=>{
    const st = groupAddLabel(g.items, kanjiMakeCard);
    html += `<div class="rg-head" style="margin-top:14px;"><h4 class="kana-table-title" style="margin:0;">${g.theme} (${g.items.length})</h4><button class="rg-add jlpt-add ${st.state==='all'?'is-added':''}" data-group="${gi}" ${st.state==='all'?'disabled':''}>${st.label}</button></div><div class="kanji-grid">`;
    g.items.forEach(it=>{
      const reading = r => r === '—' ? '—' : `${escapeHtml(r)} <span class="rj-inline">(${escapeHtml(kanaToRomaji(r))})</span>`;
      const onR = reading(it.on), kunR = reading(it.kun);
      const sentence = KANJI_SENTENCES[it.k];
      html += `<div class="kanji-card" data-jp="${it.k}">
        <span class="kj-k">${it.k}</span>
        <span class="kj-rom">音 ${onR}<br>訓 ${kunR}</span>
        <span class="kj-fr">${escapeHtml(it.fr)}</span>
        <span class="kj-ex">${escapeRj(annotateFurigana(it.ex))}</span>
        ${it.mnemo ? `<span class="kj-mnemo">💡 ${escapeHtml(it.mnemo)}</span>` : ''}
        ${it.radicals ? `<span class="kj-radicals">🧩 ${escapeHtml(it.radicals)}</span>` : ''}
        ${sentence ? `<span class="kj-sentence" data-jp-sentence="${escapeHtml(sentence.jp)}">📝 ${escapeHtml(sentence.jp)}<br><span class="kj-sentence-rom">${escapeHtml(sentence.romaji)}</span><br><span class="kj-sentence-fr">${escapeHtml(sentence.fr)}</span></span>` : ''}
      </div>`;
    });
    html += `</div>`;
  });
  panel.innerHTML = html;
  panel.querySelectorAll('.kanji-card').forEach(c=> c.addEventListener('click', ()=> speak(c.dataset.jp, 0.8)));
  panel.querySelectorAll('.kj-sentence').forEach(s=> s.addEventListener('click', e=>{ e.stopPropagation(); speak(s.dataset.jpSentence, 0.85); }));
  wireAddButtons(panel, N5_KANJI, kanjiMakeCard, ()=> renderKanjiPanel(panel));
  panel.querySelector('#kanjiSensStart').addEventListener('click', ()=>{
    kanjiSensQuiz = { level:'N5', pool:N5_KANJI_ALL, stat:'kanji', back:()=>renderKanjiPanel(panel), deck: shuffle(N5_KANJI_ALL).slice(0,20), idx:0, correct:0 };
    renderKanjiPanel(panel);
  });
}

// ---------- N4 Kanji ----------
function kanjiMakeCardN4(it){
  const parts = [it.on, it.kun].filter(r => r && r !== '—').map(kanaToRomaji);
  return newCard(it.k, parts.join(' / '), it.fr, it.ex + (it.mnemo ? ' · 💡 '+it.mnemo : ''), 'kanji', 'N4');
}

function renderN4KanjiPanel(panel){
  if(!panel) return;
  if(kanjiSensQuiz && kanjiSensQuiz.level === 'N4'){ renderKanjiSensQuiz(panel); return; }
  const n4All = N4_KANJI.flatMap(g=>g.items);
  let html = `<div class="kana-rule-note"><b>${n4All.length} kanji N4</b> — aucun doublon avec N5. Touche un kanji pour l'entendre. 💡 = astuce mnémotechnique, 🧩 = radicaux.</div>
    <button class="continue-btn" id="kanjiSensStartN4" style="margin-bottom:14px;">🎯 Quiz : kanji → sens (20 questions)</button>`;
  N4_KANJI.forEach((g, gi)=>{
    const st = groupAddLabel(g.items, kanjiMakeCardN4);
    html += `<div class="rg-head" style="margin-top:14px;"><h4 class="kana-table-title" style="margin:0;">${g.theme} (${g.items.length})</h4><button class="rg-add jlpt-add-n4 ${st.state==='all'?'is-added':''}" data-group="${gi}" ${st.state==='all'?'disabled':''}>${st.label}</button></div><div class="kanji-grid">`;
    g.items.forEach(it=>{
      const reading = r => r === '—' ? '—' : `${escapeHtml(r)} <span class="rj-inline">(${escapeHtml(kanaToRomaji(r))})</span>`;
      html += `<div class="kanji-card" data-jp="${it.k}">
        <span class="kj-k">${it.k}</span>
        <span class="kj-rom">音 ${reading(it.on)}<br>訓 ${reading(it.kun)}</span>
        <span class="kj-fr">${escapeHtml(it.fr)}</span>
        <span class="kj-ex">${escapeRj(annotateFurigana(it.ex))}</span>
        ${it.mnemo ? `<span class="kj-mnemo">💡 ${escapeHtml(it.mnemo)}</span>` : ''}
        ${it.radicals ? `<span class="kj-radicals">🧩 ${escapeHtml(it.radicals)}</span>` : ''}
      </div>`;
    });
    html += `</div>`;
  });
  panel.innerHTML = html;
  panel.querySelectorAll('.kanji-card').forEach(c=> c.addEventListener('click', ()=> speak(c.dataset.jp, 0.8)));
  panel.querySelector('#kanjiSensStartN4').addEventListener('click', ()=>{
    kanjiSensQuiz = { level:'N4', pool:n4All, stat:'kanji-n4', back:()=>renderN4KanjiPanel(panel), deck: shuffle(n4All).slice(0,20), idx:0, correct:0 };
    renderN4KanjiPanel(panel);
  });
  panel.querySelectorAll('.jlpt-add-n4').forEach(b=>{
    b.addEventListener('click', async e=>{
      e.stopPropagation();
      const g = N4_KANJI[parseInt(b.dataset.group,10)];
      const existing = existingKeySet(); let added = 0;
      g.items.forEach(it=>{
        const card = kanjiMakeCardN4(it);
        const key = cardKey(card.jp, card.romaji);
        if(existing.has(key)) return;
        phrases.push(card); existing.add(key); added++;
      });
      if(added>0) await savePhrases();
      refreshCounters();
      renderN4KanjiPanel(panel);
    });
  });
}

// Quiz « kanji → sens » : reconnaître ce que veut dire le caractère, pas sa lecture.
// C'est la compétence utile sur un panneau ou un menu, où l'on n'a pas à le prononcer.
function renderKanjiSensQuiz(panel){
  const q = kanjiSensQuiz;
  if(q.idx >= q.deck.length){
    const pct = Math.round((q.correct/q.deck.length)*100);
    if(!q.recorded){ q.recorded = true; addQuizStat(q.stat, q.correct, q.deck.length); registerStudyActivity(); celebrateNewBadges(); }
    const best = bestQuizScore(q.stat);
    panel.innerHTML = `<div class="kana-quiz-done">
      <div class="kqd-score">${q.correct}/${q.deck.length} — ${pct}%</div>
      ${best ? `<div class="kqd-best">Ton record : ${best.correct}/${best.total} (${Math.round(best.pct*100)} %)</div>` : ''}
      <div class="kqd-msg">${pct>=90?'🎉 Excellent !':pct>=70?'👍 Bien !':'💪 Continue !'}</div>
      <div class="kqd-teacher">${quizLine(pct)}</div>
      <button class="kana-quiz-restart" id="kanjiSensEnd">← Retour aux kanji</button>
    </div>`;
    panel.querySelector('#kanjiSensEnd').addEventListener('click', ()=>{ kanjiSensQuiz = null; q.back(); });
    return;
  }
  const card = q.deck[q.idx];
  const choices = shuffle([card, ...shuffle(q.pool.filter(k=>k.fr!==card.fr)).slice(0,3)]);
  panel.innerHTML = `<div class="kana-quiz-card">
    <div class="kqc-progress">${q.idx+1} / ${q.deck.length}</div>
    <div class="kqc-question is-kana">${card.k}</div>
    <div class="kqc-choices">${choices.map(c=>`<button class="kqc-btn" data-correct="${c.fr===card.fr}">${escapeHtml(c.fr)}</button>`).join('')}</div>
    <div id="kanjiSensReveal"></div>
  </div>`;
  panel.querySelectorAll('.kqc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const ok = btn.dataset.correct === 'true';
      logJlpt('kanji:' + card.k, ok, `Que veut dire ${card.k} ?`, card.fr, choices.map(c => c.fr), '', btn.textContent, card.k);
      if(ok){ btn.classList.add('correct'); q.correct++; }
      else { btn.classList.add('wrong'); panel.querySelector('[data-correct="true"]').classList.add('correct'); }
      panel.querySelectorAll('.kqc-btn').forEach(b=>b.disabled=true);
      speak(card.k, 0.8);
      const lectures = [card.on, card.kun].filter(r=>r && r!=='—').map(r=>`${r} ${rjMark('('+kanaToRomaji(r)+')')}`).join(' · ');
      panel.querySelector('#kanjiSensReveal').innerHTML =
        `<div class="listen-reveal"><b>${card.k}</b> = ${escapeHtml(card.fr)}<br>${escapeRj(lectures)}<br>${escapeRj(annotateFurigana(card.ex))}</div>
         <button class="continue-btn" id="kanjiSensNext" style="margin-top:12px;">Continuer</button>`;
      panel.querySelector('#kanjiSensNext').addEventListener('click', ()=>{ q.idx++; q.back(); });
    });
  });
}

// ---------- 6a-bis. Radicaux ----------
// La logique derrière l'apprentissage des kanji : au lieu de mémoriser 103 dessins isolés,
// reconnaître les ~25 briques (radicaux) qui reviennent partout réduit le problème à
// beaucoup moins d'éléments — et donne un SENS à la forme plutôt qu'un dessin à copier.
const KANJI_FR_BY_CHAR = Object.fromEntries(N5_KANJI_ALL.map(it => [it.k, it.fr]));

function renderRadicalsPanel(panel){
  panel.innerHTML = `<div class="skills-intro">Les radicaux ont maintenant leur propre parcours, plus complet : <b>51 radicaux de base</b>, leurs noms japonais, des histoires et leur usage dans les 2136 kanji.</div><button type="button" class="continue-btn" id="radToKanji">Ouvrir Apprendre → Kanji</button>`;
  panel.querySelector('#radToKanji').addEventListener('click', () => showView('kanji'));
}
function renderRadicalsPanelOld(panel){
  const totalKanjiCovered = new Set(KANJI_RADICALS.flatMap(r => r.k)).size;
  let html = `
    <div class="onkun-explain">
      <h4 class="kana-table-title" style="margin-top:0;">🧩 Pourquoi apprendre les radicaux plutôt que chaque kanji seul ?</h4>
      <p>Un kanji n'est presque jamais un dessin arbitraire : c'est un assemblage de <b>radicaux</b>, des briques visuelles qui portent chacune un sens ou une histoire. Une fois qu'une brique est connue, elle se reconnaît instantanément dans tous les autres kanji qui la contiennent.</p>
      <div class="onkun-example">
        Exemple concret : le radical <b class="jpchunk">木</b> (arbre) apparaît seul dans <b class="jpchunk">木</b> (arbre), puis combiné dans <b class="jpchunk">東</b> (est — le soleil qui se lève <i>derrière un arbre</i>), <b class="jpchunk">校</b> (école), <b class="jpchunk">来</b> (venir) et <b class="jpchunk">本</b> (livre/origine). Cinq kanji, une seule forme à reconnaître.
      </div>
      <p class="onkun-tip">💡 Cette page couvre <b>${KANJI_RADICALS.length} radicaux récurrents</b>, qui expliquent la construction de <b>${totalKanjiCovered} des ${N5_KANJI_ALL.length} kanji N5</b>. Touche un radical ou un kanji pour l'entendre. Le détail complet de chaque kanji reste dans l'onglet 漢字 Kanji (💡 astuce + 🧩 radicaux + 📝 phrase).</p>
    </div>
    <div class="radical-grid">`;
  KANJI_RADICALS.forEach(r=>{
    html += `<div class="radical-card">
      <div class="radical-head">
        <span class="radical-char" data-jp="${escapeHtml(r.r.split(' / ')[0])}">${escapeHtml(r.r)}</span>
        <span class="radical-meaning">${escapeHtml(r.meaning)}</span>
      </div>
      <p class="radical-story">${escapeHtml(r.story)}</p>
      <div class="radical-kanji-list">
        ${r.k.map(k=>`<span class="radical-kanji-chip" data-jp="${escapeHtml(k)}">${escapeHtml(k)}<span class="rkc-fr">${escapeHtml(KANJI_FR_BY_CHAR[k]||'')}</span></span>`).join('')}
      </div>
    </div>`;
  });
  html += `</div>`;
  panel.innerHTML = html;
  panel.querySelectorAll('.radical-char, .radical-kanji-chip').forEach(el=>
    el.addEventListener('click', ()=> speak(el.dataset.jp, 0.8)));
}

// ---------- 6b. Vocabulaire ----------
function vocabMakeCard(it){ return newCard(it.jp, it.romaji, it.fr, it.note||'', jlptLevel, jlptLevel); }

function renderVocabPanel(panel){
  const lv = L();
  const what = jlptLevel === 'N5' ? 'mots N5 essentiels qui ne sont pas déjà dans le pack de phrases' : 'mots N4, en plus de ceux du N5';
  let html = `<div class="kana-rule-note"><b>~${lv.vocabAll.length} ${what}</b>. Touche un mot pour l'entendre ; s'il a un 💡, retouche-le pour voir l'astuce. Ajoute un thème entier à tes révisions.</div>`;
  lv.vocab.forEach((g, gi)=>{
    const st = groupAddLabel(g.items, vocabMakeCard);
    html += `<div class="rg-head" style="margin-top:14px;"><h4 class="kana-table-title" style="margin:0;">${g.icon} ${g.theme} (${g.items.length})</h4><button class="rg-add jlpt-add ${st.state==='all'?'is-added':''}" data-group="${gi}" ${st.state==='all'?'disabled':''}>${st.label}</button></div><div class="kana-vocab-grid">`;
    g.items.forEach(it=>{
      html += `<div class="kana-vocab-card${it.note?' has-note':''}" data-jp="${escapeHtml(it.jp)}">
        <span class="kvc-jp">${escapeHtml(it.jp)}</span>
        <span class="kvc-rom">${escapeHtml(it.romaji)}</span>
        <span class="kvc-fr">${escapeHtml(it.fr)}</span>
        ${it.note ? `<span class="kvc-note">💡 ${escapeHtml(it.note)}</span>` : ''}
      </div>`;
    });
    html += `</div>`;
  });
  panel.innerHTML = html;
  panel.querySelectorAll('.kana-vocab-card').forEach(c=> c.addEventListener('click', ()=>{
    speak(c.dataset.jp, 0.85);
    if(c.classList.contains('has-note')) c.classList.toggle('expanded');
  }));
  wireAddButtons(panel, L().vocab, vocabMakeCard, ()=> renderVocabPanel(panel));
}

// ---------- 6c. Grammaire ----------
function renderGrammarPanel(panel){
  const lv = L();
  let html = `<div class="kana-rule-note">Les <b>${lv.grammar.length} structures testées au ${jlptLevel}</b>. Celles marquées ✓ sont déjà expliquées en détail dans l'onglet Grammaire. Touche un exemple pour l'entendre.</div>`;
  lv.grammar.forEach(g=>{
    html += `<div class="jlpt-gram">
      <div class="jg-head"><span class="jg-s">${escapeHtml(g.s)}</span>${g.covered?'<span class="jg-covered">✓ dans Grammaire</span>':'<span class="jg-new">nouveau</span>'}</div>
      <div class="jg-s-romaji">${escapeHtml(g.sRomaji)}</div>
      <div class="jg-fr">${escapeHtml(g.fr)}</div>
      ${g.ex.map(e=>`<div class="jg-ex" data-jp="${escapeHtml(e.jp)}">🔊 <b>${escapeHtml(e.jp)}</b><span class="jg-rom">${escapeHtml(e.romaji)}</span><span class="jg-tr">${escapeHtml(e.fr)}</span></div>`).join('')}
    </div>`;
  });
  panel.innerHTML = html;
  panel.querySelectorAll('.jg-ex').forEach(e=> e.addEventListener('click', ()=> speak(e.dataset.jp, 0.85)));
}

// ---------- 6d. Quiz rapide (mode A) ----------
// 60 questions : 20 vocabulaire + 20 kanji + 20 grammaire, mélangées. Romaji + explication après chaque réponse.
function buildQuizDeck(){
  const { vocabAll, kanjiAll, gquiz } = L();
  const vocabQs = shuffle(vocabAll).slice(0,20).map(v=>{
    const others = shuffle(vocabAll.filter(x=>x.fr!==v.fr)).slice(0,3).map(x=>x.fr);
    return { type:'Vocabulaire', q:`Que signifie « ${v.jp} » ?`, qRomaji:v.romaji, jp:v.jp, choices:shuffle([v.fr,...others]), ok:v.fr,
      explanation:`${v.jp} ${rjMark('('+v.romaji+')')} = ${v.fr}.` };
  });
  const kanjiQs = shuffle(kanjiAll).slice(0,20).map(k=>{
    const reading = k.kun !== '—' ? k.kun : k.on;
    const pool = kanjiAll.filter(x=>x.k!==k.k).map(x=> x.kun!=='—' ? x.kun : x.on);
    const choices = shuffle([reading,...shuffle([...new Set(pool)]).slice(0,3)]);
    return { type:'Kanji', q:`Quelle est la lecture de « ${k.k} » (${k.fr}) ?`, jp:k.k, choices, choicesRomaji:choices.map(kanaToRomaji), ok:reading,
      explanation:`${k.k} se lit ${reading} ${rjMark('('+kanaToRomaji(reading)+')')} — « ${k.fr} ». Exemple : ${annotateFurigana(k.ex)}` };
  });
  const gramQs = shuffle(gquiz).slice(0,20).map(g=>{
    const sc = shuffleChoicePair(g.choices, g.choicesRomaji);
    return { type:'Grammaire', q:g.q, qRomaji:g.qRomaji, jp:g.q.replace(/＿+/, g.ok), choices:sc.choices, choicesRomaji:sc.choicesRomaji, ok:g.ok,
      explanation:g.explanation };
  });
  return shuffle([...vocabQs, ...kanjiQs, ...gramQs]);
}

function renderQuizSetup(panel){
  panel.innerHTML = `<div class="kana-rule-note">QCM d'entraînement : <b>60 questions</b> (20 vocabulaire + 20 kanji + 20 grammaire), mélangées à chaque session, romaji + explication après chaque réponse. Compte ~15 min. Pas de chronomètre — pour l'entraînement chronométré, utilise l'Examen blanc.</div>
    <button class="continue-btn" id="jlptQuizStart">🎯 Commencer le quiz (60 questions)</button>`;
  panel.querySelector('#jlptQuizStart').addEventListener('click', ()=>{
    quizState = { deck: buildQuizDeck(), idx:0, correct:0, byType:{Vocabulaire:[0,0],Kanji:[0,0],Grammaire:[0,0]} };
    renderQuizCard(panel);
  });
}

// Affiche une ligne de choix avec romaji en sous-titre (sauf pour les traductions françaises)
function choiceButtonsHtml(choices, choicesRomaji, ok){
  return choices.map((c,i)=>`<button class="kqc-btn" data-ok="${c===ok}" data-choice="${escapeHtml(c)}">${escapeHtml(c)}${choicesRomaji?`<span class="kqc-btn-rom">${escapeHtml(choicesRomaji[i])}</span>`:''}</button>`).join('');
}

function renderQuizCard(panel){
  const q = quizState;
  if(q.idx >= q.deck.length){
    const pct = Math.round((q.correct/q.deck.length)*100);
    const line = t => `${t} : ${q.byType[t][0]}/${q.byType[t][1]}`;
    if(!q.recorded){
      q.recorded = true;
      // Comparé à la tentative précédente AVANT d'enregistrer celle-ci, pour un vrai delta.
      const prevHistory = getQuizStats(L().quizStat);
      const prevBest = bestQuizScore(L().quizStat);
      addQuizStat(L().quizStat, q.correct, q.deck.length); registerStudyActivity();
      if(prevHistory.length){
        const prev = prevHistory[prevHistory.length-1];
        const prevPct = Math.round((prev.correct/prev.total)*100);
        if(prevBest && q.correct >= prevBest.total * prevBest.pct && pct > Math.round(prevBest.pct*100)){
          celebrate('quizRecord', { emoji:'🏆', title:'Nouveau record' });
        } else if(pct > prevPct + 5){
          celebrate('quizImprovement', { emoji:'📈', title:'Progrès mesuré', params:{ from:`${prev.correct}/${prev.total}`, to:`${q.correct}/${q.deck.length}`, delta: pct-prevPct, section:'ce quiz JLPT' } });
        }
      }
      celebrateNewBadges();
    }
    const best = bestQuizScore(L().quizStat);
    panel.innerHTML = `<div class="kana-quiz-done">
      <div class="kqd-score">${q.correct}/${q.deck.length} — ${pct}%</div>
      ${best ? `<div class="kqd-best">Ton record : ${best.correct}/${best.total} (${Math.round(best.pct*100)} %)</div>` : ''}
      <div class="kqd-msg">${pct>=80?'🎉 Niveau examen atteint !':pct>=55?'👍 Tu serais reçue — continue pour la marge.':'💪 Revois les sections faibles ci-dessous.'}</div>
      <div class="kqd-teacher">${quizLine(pct)}</div>
      <p style="font-size:13px;color:#5f574d;">${line('Vocabulaire')} · ${line('Kanji')} · ${line('Grammaire')}</p>
      <button class="kana-quiz-restart" id="jlptQuizRestart">🔄 Nouvelle session</button>
    </div>`;
    panel.querySelector('#jlptQuizRestart').addEventListener('click', ()=> renderQuizSetup(panel));
    return;
  }
  const card = q.deck[q.idx];
  panel.innerHTML = `<div class="kana-quiz-card">
    <div class="kqc-progress">${q.idx+1} / ${q.deck.length} · <span class="jq-type">${card.type}</span></div>
    <div class="jq-question">${escapeHtml(card.q)}</div>
    ${card.qRomaji ? `<div class="jq-q-romaji">${escapeHtml(card.qRomaji)}</div>` : ''}
    <div class="kqc-choices listen-choices">
      ${choiceButtonsHtml(card.choices, card.choicesRomaji, card.ok)}
    </div>
    <div id="jqReveal"></div>
  </div>`;
  panel.querySelectorAll('.kqc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const ok = btn.dataset.ok === 'true';
      q.byType[card.type][1]++;
      logJlpt(card.type + ':' + (card.q || card.jp), ok, card.q || card.jp, card.ok, card.choices, card.explanation, btn.textContent, card.jp);
      if(ok){ btn.classList.add('correct'); q.correct++; q.byType[card.type][0]++; }
      else { btn.classList.add('wrong'); panel.querySelector('[data-ok="true"]').classList.add('correct'); }
      panel.querySelectorAll('.kqc-btn').forEach(b=>b.disabled=true);
      speak(card.jp, 0.85);
      panel.querySelector('#jqReveal').innerHTML = `<div class="listen-reveal">${escapeRj(card.explanation)}</div><button class="continue-btn" id="jqNext" style="margin-top:12px;">Continuer</button>`;
      panel.querySelector('#jqNext').addEventListener('click', ()=>{ q.idx++; renderQuizCard(panel); });
    });
  });
}

// ---------- 6e. Conseils examen ----------
function renderTipsPanel(panel){
  const weak = weakCategory();
  const weakHtml = weak
    ? `<div class="weak-point-banner">📌 <b>Ton point faible actuel :</b> ${escapeHtml(weak.cat)} (${weak.correct}/${weak.total} soit ${Math.round(weak.ratio*100)}% de réussite sur tes examens blancs). Concentre tes prochaines sessions sur cette section.</div>`
    : `<div class="weak-point-banner weak-point-empty">📌 Passe un <b>Examen blanc</b> et sauvegarde le résultat pour voir apparaître ton point faible ici.</div>`;

  panel.innerHTML = `
    <h4 class="kana-table-title">📋 Format officiel de l'examen (source : JEES)</h4>
    <div class="kana-table-wrap"><table class="gram jlpt-plan">
      <tr><th>Section</th><th>Durée</th><th>Questions</th><th>Score max</th></tr>
      <tr><td>1 — Vocabulaire (文字・語彙)</td><td>${L().minutes.Vocabulaire} min</td><td>~35</td><td>60 pts</td></tr>
      <tr><td>2 — Grammaire + lecture (文法・読解)</td><td>${L().minutes.Grammaire} min</td><td>~35</td><td>60 pts</td></tr>
      <tr><td>3 — Compréhension orale (聴解)</td><td>${L().minutes.Oral} min</td><td>~30</td><td>60 pts</td></tr>
    </table></div>
    <div class="kana-rule-note" style="margin-top:12px;">Score total : <b>180 points</b>. Il existe un <b>score minimum par section</b> — on peut être éliminé sur une seule section, même avec un excellent score global. Seuil couramment cité pour le ${jlptLevel} : <b>≥ 19/60 par section</b> ET <b>≥ ${L().passTotal}/180 au total</b>${jlptLevel==='N4' ? ' (au vrai N4, vocabulaire et grammaire sont notés ensemble sur 120, avec un minimum de 38)' : ''} — à reconfirmer auprès du JEES pour la session exacte.</div>

    <h4 class="kana-table-title" style="margin-top:20px;">🎯 Conseils stratégiques</h4>
    <ul class="tips-list">
      <li>Ne laisse <b>jamais</b> une question sans réponse — il n'y a aucune pénalité pour une mauvaise réponse.</li>
      <li><b>Section vocabulaire :</b> commence par ce que tu connais, reviens sur les autres à la fin.</li>
      <li><b>Section grammaire :</b> lis toute la phrase avant de répondre — le sens général aide souvent plus que la règle isolée.</li>
      <li><b>Section orale :</b> le texte n'est lu qu'une seule fois — concentre-toi sur les mots-clés (qui, quoi, quand, où), pas sur chaque mot.</li>
      <li>Arrive <b>20 minutes avant</b> le début de l'épreuve.</li>
      <li>Apporte ta <b>convocation</b> + une <b>pièce d'identité</b> valide.</li>
    </ul>

    <h4 class="kana-table-title" style="margin-top:20px;">📝 S'inscrire (infos à vérifier)</h4>
    <ul class="tips-list">
      <li>Le JLPT a lieu deux fois par an (en général <b>juillet</b> et <b>décembre</b>) ; les dates et les frais changent chaque année.</li>
      <li>Au Japon, l'inscription se fait par les organismes officiels : <b>vérifie toujours sur jlpt.jp</b> avant de t'inscrire.</li>
      <li>Garde ta convocation et une pièce d'identité pour le jour J.</li>
    </ul>

    <h4 class="kana-table-title" style="margin-top:20px;">🔍 Ton point faible</h4>
    ${weakHtml}
  `;
}

// ---------- 6f. Examen blanc (mode B) ----------
const SECTION_META = {
  Vocabulaire: { label:'Section 1 — Vocabulaire (文字・語彙)' },
  Grammaire:   { label:'Section 2 — Grammaire + lecture (文法・読解)' },
  Oral:        { label:'Section 3 — Compréhension orale (聴解)' },
};
const SECTION_ORDER = ['Vocabulaire','Grammaire','Oral'];
const PASS_SECTION = 19;

function buildExamSection1(){
  // 20 vocabulaire (sens) + 15 lecture de kanji = 35, comme la vraie section 文字・語彙
  const { vocabAll, kanjiAll } = L();
  const vocabQs = shuffle(vocabAll).slice(0,20).map(v=>{
    const others = shuffle(vocabAll.filter(x=>x.fr!==v.fr)).slice(0,3).map(x=>x.fr);
    return { kind:'vocab', q:`Que signifie « ${v.jp} » ?`, qRomaji:v.romaji, jp:v.jp, choices:shuffle([v.fr,...others]), ok:v.fr, tag:v.jp };
  });
  const kanjiQs = shuffle(kanjiAll).slice(0,15).map(k=>{
    const reading = k.kun !== '—' ? k.kun : k.on;
    const pool = kanjiAll.filter(x=>x.k!==k.k).map(x=> x.kun!=='—' ? x.kun : x.on);
    const choices = shuffle([reading,...shuffle([...new Set(pool)]).slice(0,3)]);
    return { kind:'kanji', q:`Quelle est la lecture de « ${k.k} » (${k.fr}) ?`, jp:k.k, choices, choicesRomaji:choices.map(kanaToRomaji), ok:reading, tag:k.k };
  });
  return shuffle([...vocabQs, ...kanjiQs]);
}
function buildExamSection2(){
  // 35 questions de grammaire à trous ; s'il y a moins de 35 questions, la liste est cyclée.
  const gq = L().gquiz;
  const readingQs = jlptLevel === 'N4' ? buildReadingQuestions() : [];
  const pool = shuffle([...gq, ...shuffle(gq)]).slice(0, 35 - readingQs.length);
  const grammarQs = pool.map(g => {
    const sc = shuffleChoicePair(g.choices, g.choicesRomaji);
    return { kind:'grammar', q:g.q, qRomaji:g.qRomaji, jp:g.q.replace(/＿+/, g.ok), choices:sc.choices, choicesRomaji:sc.choicesRomaji, ok:g.ok, tag:g.ok, explanation:g.explanation };
  });
  return [...grammarQs, ...readingQs];
}
// N4 : 4 passages tirés au hasard (8 à 12 questions), posés en fin de section 2 comme 読解 dans l'examen réel.
function buildReadingQuestions(){
  const passages = shuffle(READING_TEXTS_N4).slice(0, 4);
  return passages.flatMap(t => t.questions.map(q => ({
    kind:'reading', passage:{ title:t.title, kind:t.kind, lines:t.lines }, q:q.q, choices:shuffle([...q.choices]), ok:q.ok, tag:t.title, explanation:q.explanation,
  })));
}
function buildExamSection3(){
  // N4 : vrais dialogues d'examen, entendus sans texte, question sur un détail.
  if(jlptLevel === 'N4'){
    return drawN4Listening(20).map(it=>({ kind:'dialogue', item:it, q:it.q, choices:shuffle([...it.choices]), ok:it.ok, tag:'Compréhension orale' }));
  }
  // N5 : réplique affichée (jp + romaji) + lue par le TTS, puis question sur le sens
  const npcTurns = CONVERSATIONS.filter(c=>Array.isArray(c.turns)).flatMap(c=>c.turns.filter(t=>t.speaker==='npc' && t.jp && t.fr));
  const picked = shuffle(npcTurns).slice(0,20);
  return picked.map(t=>{
    const others = shuffle(npcTurns.filter(x=>x.fr!==t.fr)).slice(0,3).map(x=>x.fr);
    return { kind:'listening', q:'Qu\'est-ce que la personne vient de dire ?', jp:t.jp, romaji:t.romaji, choices:shuffle([t.fr,...others]), ok:t.fr, tag:'Compréhension orale' };
  });
}

// ---------- Écoutes N4 : dialogues à deux voix ----------
function playDialogue(it){
  speakSequence(it.lines.map(l=>({ text:l.jp, pitch: l.who === 'F' ? 1.25 : 0.85 })), 0.9);
}
function dialogueReviewHtml(it, chosen){
  return `<div class="jl-review">
    <div class="jl-setting">🎧 ${escapeHtml(it.setting)}</div>
    ${it.lines.map(l=>`<div class="jl-line"><span class="jl-who">${l.who === 'F' ? '👩' : '👨'}</span><div><b>${escapeHtml(l.jp)}</b><span class="jl-rom">${escapeHtml(l.romaji)}</span><span class="jl-fr">${escapeHtml(l.fr)}</span></div></div>`).join('')}
    <div class="jl-q">❓ ${escapeHtml(it.q)}</div>
    <div class="jl-answer">✓ ${escapeHtml(it.ok)}${chosen && chosen !== it.ok ? ` <span class="jl-chosen">— tu avais répondu : ${escapeHtml(chosen)}</span>` : ''}</div>
    <div class="listen-reveal">${escapeHtml(it.explanation)}</div>
  </div>`;
}

// ---------- Pièges & annales ----------
// Contenu original inspiré du format officiel et des pièges récurrents (pas des sujets réels).
let piegesSub = 'traps';
let piegesQuiz = null;
const PIEGES_SUBS = [['traps','⚠️ Pièges'],['quiz','🎯 Quiz pièges'],['order','★ Phrases à ordonner'],['format','📋 Types de questions'],['grammar','📐 Grammaire clé'],['themes','🗂️ Thèmes']];

function exHtml(e){ return `<div class="jg-ex" data-jp="${escapeHtml(e.jp)}">🔊 <b>${escapeHtml(e.jp)}</b><span class="jg-rom">${escapeHtml(e.romaji)}</span><span class="jg-tr">${escapeHtml(e.fr)}</span></div>`; }

function piegesBodyHtml(D){
  if(piegesSub === 'traps'){
    const cats = [...new Set(D.traps.map(t=>t.cat))];
    return cats.map(c=>`<h4 class="kana-table-title" style="margin-top:16px;">${escapeHtml(c)}</h4>` +
      D.traps.filter(t=>t.cat===c).map(t=>`<div class="jlpt-gram"><div class="jg-head"><span class="jg-s">${escapeHtml(t.title)}</span></div><div class="jg-fr">${escapeRj(escapeHtml(t.explanation))}</div>${t.examples.map(exHtml).join('')}</div>`).join('')).join('');
  }
  if(piegesSub === 'format'){
    return D.format.map(f=>`<div class="jlpt-gram"><div class="jg-head"><span class="jg-s">${escapeHtml(f.name)}</span><span class="jg-new">${escapeHtml(f.section)}</span></div><div class="jg-fr">${escapeHtml(f.what)}</div><div class="jg-fr">💡 ${escapeHtml(f.tip)}</div></div>`).join('');
  }
  if(piegesSub === 'grammar'){
    return `<div class="kana-rule-note">Classés du plus souvent évalué au moins souvent. Les structures marquées ✓ dans l'onglet Grammaire sont détaillées là-bas.</div>` +
      D.topGrammar.map((g,i)=>`<div class="jlpt-gram"><div class="jg-head"><span class="jg-s">${i+1}. ${escapeHtml(g.s)}</span></div><div class="jg-fr">📌 ${escapeHtml(g.why)}</div><div class="jg-fr">⚠️ ${escapeHtml(g.trap)}</div></div>`).join('');
  }
  if(piegesSub === 'themes'){
    return `<div class="kana-rule-note">Les sujets reviennent d'une session à l'autre : si tu connais le vocabulaire de ces situations, tu comprends déjà l'essentiel des textes.</div>` +
      D.themes.map(t=>`<div class="jlpt-gram"><div class="jg-head"><span class="jg-s">${t.icon} ${escapeHtml(t.theme)}</span></div><div class="jg-fr">${escapeHtml(t.desc)}</div><div class="jg-fr">📖 ${escapeHtml(t.words)}</div></div>`).join('');
  }
  const isOrder = piegesSub === 'order';
  const n = isOrder ? D.ordering.length : D.quiz.length;
  return `<div class="kana-rule-note">${isOrder
    ? `<b>Questions ★</b> : 4 morceaux à ranger pour former une phrase, et on te demande celui qui tombe dans la case ★ (la 3e). Astuce d'examen : construis d'abord toute la phrase sur ton brouillon, <b>puis</b> regarde la case ★.`
    : `<b>${n} questions pièges</b> construites sur les erreurs classiques de l'examen : chaque mauvaise réponse est celle que beaucoup choisissent.`} Série de ${isOrder?10:15}, explication après chaque réponse.</div>
    <button class="continue-btn" id="piegesStart">${isOrder?'★ Commencer les phrases à ordonner':'🎯 Commencer le quiz pièges'}</button>`;
}

function renderPiegesPanel(panel){
  if(piegesQuiz){ renderPiegesCard(panel); return; }
  const D = PIEGES[jlptLevel];
  panel.innerHTML = `<div class="kana-rule-note">📚 Contenu <b>original</b>, construit d'après le format officiel du JLPT ${jlptLevel} et ses pièges récurrents. Ce ne sont pas des sujets réels : le JEES ne publie qu'un sujet d'exemple par niveau — fais-le sur le site officiel en plus.</div>
    <div class="pieges-subs">${PIEGES_SUBS.map(([k,l])=>`<button class="mode-chip ${k===piegesSub?'active':''}" data-sub="${k}">${l}</button>`).join('')}</div>
    <div id="piegesBody">${piegesBodyHtml(D)}</div>`;
  panel.querySelectorAll('.pieges-subs .mode-chip').forEach(b=> b.addEventListener('click', ()=>{ piegesSub = b.dataset.sub; renderPiegesPanel(panel); }));
  panel.querySelectorAll('.jg-ex').forEach(e=> e.addEventListener('click', ()=> speak(e.dataset.jp, 0.85)));
  const start = panel.querySelector('#piegesStart');
  if(start) start.addEventListener('click', ()=>{
    if(piegesSub === 'order'){
      piegesQuiz = { kind:'order', deck: shuffle(D.ordering).slice(0,10), idx:0, correct:0 };
    } else {
      const deck = shuffle(D.quiz).slice(0,15).map(g=>{
        const sc = shuffleChoicePair(g.choices, g.choicesRomaji);
        return { ...g, choices:sc.choices, choicesRomaji: sc.choicesRomaji && sc.choicesRomaji.map((r,i)=> r===sc.choices[i] ? '' : r) };
      });
      piegesQuiz = { kind:'quiz', deck, idx:0, correct:0 };
    }
    renderPiegesCard(panel);
  });
}

function renderPiegesCard(panel){
  const q = piegesQuiz, stat = `pieges-${jlptLevel}`;
  if(q.idx >= q.deck.length){
    const pct = Math.round((q.correct/q.deck.length)*100);
    const key = stat + (q.kind === 'order' ? '-order' : '');
    if(!q.recorded){ q.recorded = true; addQuizStat(key, q.correct, q.deck.length); registerStudyActivity(); celebrateNewBadges(); }
    const best = bestQuizScore(key);
    panel.innerHTML = `<div class="kana-quiz-done">
      <div class="kqd-score">${q.correct}/${q.deck.length} — ${pct}%</div>
      ${best ? `<div class="kqd-best">Ton record : ${best.correct}/${best.total} (${Math.round(best.pct*100)} %)</div>` : ''}
      <div class="kqd-msg">${pct>=80?'🎉 Tu évites les pièges !':pct>=55?'👍 Presque — relis les pièges ratés.':'💪 Retourne lire l\'onglet Pièges, puis recommence.'}</div>
      <div class="kqd-teacher">${quizLine(pct)}</div>
      <button class="kana-quiz-restart" id="piegesEnd">← Retour</button>
    </div>`;
    panel.querySelector('#piegesEnd').addEventListener('click', ()=>{ piegesQuiz = null; renderPiegesPanel(panel); });
    return;
  }
  const card = q.deck[q.idx];
  let body, choices, choicesRomaji = null, ok, reveal, jp;
  if(q.kind === 'order'){
    ok = card.pieces[2];
    choices = shuffle([...card.pieces]);
    const slots = ['＿＿','＿＿','★','＿＿'].map(s=>`<span class="po-slot${s==='★'?' star':''}">${s}</span>`).join('');
    body = `<div class="jq-question">Quel morceau va dans la case ★ ?</div><div class="po-sentence">${escapeHtml(card.pre||'')}${slots}${escapeHtml(card.post||'')}</div><div class="jq-q-romaji">${escapeHtml(card.fr)}</div>`;
    jp = (card.pre||'') + card.pieces.join('') + (card.post||'');
    reveal = `<b>${escapeHtml(jp)}</b> ${rjMark('('+card.romaji+')')}<br>${escapeHtml(card.pieces.join(' → '))}<br>${escapeHtml(card.explanation)}`;
  } else {
    ok = card.ok; choices = card.choices; choicesRomaji = card.choicesRomaji;
    body = `<div class="jq-question">${escapeHtml(card.q)}</div>${card.qRomaji && card.qRomaji !== card.q ? `<div class="jq-q-romaji">${escapeHtml(card.qRomaji)}</div>` : ''}`;
    jp = /＿/.test(card.q) ? card.q.replace(/＿+/, ok) : null;
    reveal = escapeHtml(card.explanation);
  }
  panel.innerHTML = `<div class="kana-quiz-card">
    <div class="kqc-progress">${q.idx+1} / ${q.deck.length}${card.cat ? ` · <span class="jq-type">${escapeHtml(card.cat)}</span>` : ''}</div>
    ${body}
    <div class="kqc-choices listen-choices">${choiceButtonsHtml(choices, choicesRomaji, ok)}</div>
    <div id="piegesReveal"></div>
  </div>`;
  panel.querySelectorAll('.kqc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const good = btn.dataset.ok === 'true';
      logJlpt('pieges:' + (card.q || card.pre || '') + (card.ok || ''), good, card.q || ('Quel morceau va dans la case ★ ? ' + (card.pre || '') + '＿＿★＿＿' + (card.post || '')), ok, choices, card.explanation, btn.textContent, jp || '');
      if(good){ btn.classList.add('correct'); q.correct++; }
      else { btn.classList.add('wrong'); panel.querySelector('[data-ok="true"]').classList.add('correct'); }
      panel.querySelectorAll('.kqc-btn').forEach(b=>b.disabled=true);
      if(jp) speak(jp, 0.85);
      panel.querySelector('#piegesReveal').innerHTML = `<div class="listen-reveal">${reveal}</div><button class="continue-btn" id="piegesNext" style="margin-top:12px;">Continuer</button>`;
      panel.querySelector('#piegesNext').addEventListener('click', ()=>{ q.idx++; renderPiegesCard(panel); });
    });
  });
}

let n4Listen = null;
function renderN4ListeningPanel(panel){
  if(!n4Listen){
    const best = bestQuizScore('listening-n4');
    panel.innerHTML = `<div class="kana-rule-note"><b>${N4_LISTEN_ALL.length} écoutes au format de l'examen N4</b> : un dialogue entre deux personnes, puis une question sur un <b>détail</b> (heure, lieu, ce qu'il faut apporter, pourquoi…). Comme le jour J, le texte est caché : écoute d'abord, autant de fois que tu veux. Après ta réponse, tu vois la transcription et l'explication.</div>
      ${best ? `<div class="kqd-best">Ton record : ${best.correct}/${best.total}</div>` : ''}
      <button class="continue-btn" id="n4ListenStart">🎧 Commencer (10 écoutes)</button>`;
    panel.querySelector('#n4ListenStart').addEventListener('click', ()=>{
      n4Listen = { deck: drawN4Listening(10), idx:0, correct:0 };
      renderN4ListeningPanel(panel);
    });
    return;
  }
  const q = n4Listen;
  if(q.idx >= q.deck.length){
    const pct = Math.round((q.correct/q.deck.length)*100);
    if(!q.recorded){ q.recorded = true; addQuizStat('listening-n4', q.correct, q.deck.length); registerStudyActivity(); celebrateNewBadges(); }
    panel.innerHTML = `<div class="kana-quiz-done">
      <div class="kqd-score">${q.correct}/${q.deck.length} — ${pct}%</div>
      <div class="kqd-teacher">${quizLine(pct)}</div>
      <button class="kana-quiz-restart" id="n4ListenEnd">🔄 Nouvelle série</button>
    </div>`;
    panel.querySelector('#n4ListenEnd').addEventListener('click', ()=>{ n4Listen = null; renderN4ListeningPanel(panel); });
    return;
  }
  const it = q.deck[q.idx];
  const choices = shuffle([...it.choices]);
  panel.innerHTML = `<div class="kana-quiz-card">
    <div class="kqc-progress">${q.idx+1} / ${q.deck.length}</div>
    <div class="exam-listen-box">
      <div class="jl-setting">🎧 ${escapeHtml(it.setting)}</div>
      <button class="listen-btn" id="n4Replay">▶ Écouter / réécouter</button>
    </div>
    <div class="jq-question">${escapeHtml(it.q)}</div>
    <div class="kqc-choices listen-choices">${choiceButtonsHtml(choices, null, it.ok)}</div>
    <div id="n4ListenReveal"></div>
  </div>`;
  playDialogue(it);
  panel.querySelector('#n4Replay').addEventListener('click', ()=> playDialogue(it));
  panel.querySelectorAll('.kqc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const ok = btn.dataset.ok === 'true';
      logJlpt('listen:' + it.q, ok, it.q, it.ok, choices, it.explanation || '', btn.textContent, '');
      if(ok){ btn.classList.add('correct'); q.correct++; }
      else { btn.classList.add('wrong'); panel.querySelector('[data-ok="true"]').classList.add('correct'); }
      panel.querySelectorAll('.kqc-btn').forEach(b=>b.disabled=true);
      panel.querySelector('#n4ListenReveal').innerHTML = dialogueReviewHtml(it, btn.dataset.choice) +
        `<button class="continue-btn" id="n4ListenNext" style="margin-top:12px;">Continuer</button>`;
      panel.querySelector('#n4ListenNext').addEventListener('click', ()=>{ q.idx++; renderN4ListeningPanel(panel); });
    });
  });
}

function renderExamSetup(panel){
  const weak = weakCategory();
  panel.innerHTML = `
    <div class="kana-rule-note"><b>Examen blanc ${jlptLevel} complet</b>, fidèle au format réel : 3 sections chronométrées (${SECTION_ORDER.map(s=>L().minutes[s]).join(' + ')} min), 90 questions au total, réussite à ${L().passTotal}/180. ${jlptLevel === 'N4' ? 'La section 2 se termine par 4 textes de lecture (mails, avis, articles) avec leurs questions. ' : ''}Pendant l'examen, pas de correction immédiate — comme le vrai jour J. Le rapport final arrive à la fin. La section passe automatiquement soit quand le temps est écoulé, soit dès que tu as répondu à toutes les questions.</div>
    ${weak ? `<div class="weak-point-banner">📌 Point à surveiller : <b>${escapeHtml(weak.cat)}</b> (${Math.round(weak.ratio*100)}% de réussite jusqu'ici).</div>` : ''}
    <button class="continue-btn" id="jlptExamStart">📝 Commencer l'examen blanc</button>
  `;
  panel.querySelector('#jlptExamStart').addEventListener('click', ()=>{
    examState = {
      sections: { Vocabulaire: buildExamSection1(), Grammaire: buildExamSection2(), Oral: buildExamSection3() },
      sectionIdx: 0, idx: 0, timerId:null, secondsLeft:0,
      results: { Vocabulaire:{correct:0,total:0}, Grammaire:{correct:0,total:0}, Oral:{correct:0,total:0} },
      errors: [], reading: { correct:0, total:0 },
    };
    startExamSection(panel);
  });
}

function startExamSection(panel){
  const sectionName = SECTION_ORDER[examState.sectionIdx];
  examState.idx = 0;
  examState.secondsLeft = L().minutes[sectionName] * 60;
  if(examState.timerId) clearInterval(examState.timerId);
  examState.timerId = setInterval(()=>{
    examState.secondsLeft--;
    const t = document.getElementById('examTimer');
    if(t) t.textContent = fmtTime(examState.secondsLeft);
    if(examState.secondsLeft <= 0){ advanceExamSection(panel); }
  }, 1000);
  renderExamQuestion(panel);
}
function fmtTime(s){
  s = Math.max(0, s);
  const m = Math.floor(s/60), sec = s%60;
  return `${m}:${sec.toString().padStart(2,'0')}`;
}

function advanceExamSection(panel){
  if(examState.timerId){ clearInterval(examState.timerId); examState.timerId = null; }
  examState.sectionIdx++;
  if(examState.sectionIdx >= SECTION_ORDER.length){ renderExamReport(panel); return; }
  startExamSection(panel);
}

function renderExamQuestion(panel){
  const sectionName = SECTION_ORDER[examState.sectionIdx];
  const deck = examState.sections[sectionName];
  if(examState.idx >= deck.length){ advanceExamSection(panel); return; }
  const card = deck[examState.idx];
  const meta = SECTION_META[sectionName];

  let bodyHtml = '';
  if(card.kind === 'reading'){
    bodyHtml = `<div class="exam-reading-box"><div class="jl-setting">📖 Lecture — ${escapeHtml(card.passage.kind)}</div>
      ${card.passage.lines.map(l=>`<p class="exam-reading-line"><b>${escapeHtml(l.jp)}</b><span class="rj-inline">${escapeHtml(l.romaji)}</span></p>`).join('')}</div>
      <div class="jq-question">${escapeHtml(card.q)}</div>`;
  } else if(card.kind === 'dialogue'){
    bodyHtml = `<div class="exam-listen-box">
      <div class="jl-setting">🎧 ${escapeHtml(card.item.setting)}</div>
      <button class="listen-btn" id="examReplay">▶ Réécouter</button>
    </div>
    <div class="jq-question">${escapeHtml(card.q)}</div>`;
  } else if(card.kind === 'listening'){
    bodyHtml = `<div class="exam-listen-box">
      <div class="jp-text" data-jp="${escapeHtml(card.jp)}">${escapeHtml(card.jp)}</div>
      <div class="romaji">${escapeHtml(card.romaji||'')}</div>
      <button class="listen-btn" id="examReplay">▶ Réécouter</button>
    </div>`;
  } else if(card.qRomaji){
    bodyHtml = `<div class="jq-question">${escapeHtml(card.q)}</div><div class="jq-q-romaji">${escapeHtml(card.qRomaji)}</div>`;
  } else {
    bodyHtml = `<div class="jq-question">${escapeHtml(card.q)}</div>`;
  }

  panel.innerHTML = `
    <div class="exam-section-head">
      <span>${meta.label}</span>
      <span class="exam-timer" id="examTimer">${fmtTime(examState.secondsLeft)}</span>
    </div>
    <div class="kqc-progress">${examState.idx+1} / ${deck.length}</div>
    <div class="kana-quiz-card">
      ${bodyHtml}
      <div class="kqc-choices listen-choices">
        ${choiceButtonsHtml(card.choices, card.choicesRomaji, card.ok)}
      </div>
    </div>
  `;
  if(card.kind === 'listening'){
    speak(card.jp, 0.85);
    panel.querySelector('#examReplay').addEventListener('click', ()=> speak(card.jp, 0.85));
  }
  if(card.kind === 'dialogue'){
    playDialogue(card.item);
    panel.querySelector('#examReplay').addEventListener('click', ()=> playDialogue(card.item));
  }
  panel.querySelectorAll('.kqc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const ok = btn.dataset.ok === 'true';
      const sec = examState.results[sectionName];
      sec.total++;
      if(ok) sec.correct++;
      if(card.kind === 'reading'){ examState.reading.total++; if(ok) examState.reading.correct++; }
      else examState.errors.push({ section:sectionName, kind:card.kind, tag:card.tag, chosen:btn.dataset.choice, correct:card.ok, item:card.item });
      examState.idx++;
      renderExamQuestion(panel);
    });
  });
}

// Regroupe les erreurs par type et retourne les 3 plus fréquentes, avec un libellé lisible
function topErrorTypes(errors){
  const counts = {};
  errors.forEach(e=>{
    let key;
    if(e.kind === 'grammar'){
      const pair = [e.chosen, e.correct].sort().join(' / ');
      key = `Tu confonds souvent ${pair}`;
    } else if(e.kind === 'kanji'){
      key = `Lecture de kanji à revoir : ${e.tag}`;
    } else if(e.kind === 'reading'){
      key = `Lecture à retravailler : « ${e.tag} »`;
    } else if(e.kind === 'vocab'){
      key = `Vocabulaire à revoir : ${e.tag}`;
    } else {
      key = 'Compréhension orale — mots-clés manqués';
    }
    counts[key] = (counts[key]||0) + 1;
  });
  return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>k);
}

function renderExamReport(panel){
  const scores = {};
  SECTION_ORDER.forEach(s=>{
    const r = examState.results[s];
    scores[s] = { correct:r.correct, total:r.total, score60: r.total ? Math.round((r.correct/r.total)*60) : 0 };
  });
  const total = SECTION_ORDER.reduce((sum,s)=> sum + scores[s].score60, 0);
  const failedSections = SECTION_ORDER.filter(s => scores[s].score60 < PASS_SECTION);
  const passTotal = L().passTotal;
  const passed = total >= passTotal && failedSections.length === 0;
  const topErrors = topErrorTypes(examState.errors);
  const missedDialogues = examState.errors.filter(e=>e.item);

  const record = { date: new Date().toISOString(), level: jlptLevel, scores, total, passed, failedSections, topErrors, reading: examState.reading.total ? { ...examState.reading } : undefined };
  // Un examen blanc complet est une vraie session de travail : il doit compter dans la série.
  registerStudyActivity();
  // Comparaison avec la tentative précédente, AVANT que celle-ci ne soit sauvegardée —
  // c'est la seule façon d'avoir un vrai delta plutôt qu'un commentaire générique.
  const prevRecord = loadHistory().slice(-1)[0];

  panel.innerHTML = `
    <div class="exam-report">
      <div class="exam-verdict ${passed?'pass':'fail'}">${passed ? '🎉 Réussi' : '💪 Échoué'}</div>
      <div class="exam-total">${total} / 180</div>
      <div class="exam-score-grid">
        ${SECTION_ORDER.map(s=>`<div class="exam-score-cell ${scores[s].score60<PASS_SECTION?'weak':''}"><b>${s}</b><span>${scores[s].correct}/${scores[s].total} · ${scores[s].score60}/60</span></div>`).join('')}
      </div>
      ${examState.reading.total ? `<div class="listen-reveal">📖 Dont lecture : <b>${examState.reading.correct}/${examState.reading.total}</b> (à ${Math.round(examState.reading.correct/examState.reading.total*100)} %). La lecture pèse ~30 % du score : vise 70 % ou plus.</div>` : ''}
      ${failedSections.length ? `<div class="listen-reveal">Section${failedSections.length>1?'s':''} sous le seuil (< 19/60) : <b>${failedSections.join(', ')}</b>${!passed && failedSections.length===0 ? ' — c\'est le score total qui manque.' : ''}</div>` : (!passed ? `<div class="listen-reveal">Toutes les sections sont au-dessus du seuil, mais le total (${total}/180) reste sous ${passTotal}.</div>` : '')}
      ${topErrors.length ? `<div class="exam-errors"><b>Top erreurs à retravailler :</b><ul class="tips-list">${topErrors.map(t=>`<li>${escapeHtml(t)}</li>`).join('')}</ul></div>` : ''}
      ${missedDialogues.length ? `<details class="exam-missed"><summary>🎧 Revoir les ${missedDialogues.length} écoute${missedDialogues.length>1?'s':''} ratée${missedDialogues.length>1?'s':''} (transcription + explication)</summary>${missedDialogues.map(e=>dialogueReviewHtml(e.item, e.chosen)).join('')}</details>` : ''}
      <button class="continue-btn" id="examSave">💾 Sauvegarder ce résultat</button>
      <button class="kana-quiz-restart" id="examRestart" style="margin-top:10px;">🔄 Nouvel examen blanc</button>
    </div>
  `;
  panel.querySelector('#examSave').addEventListener('click', (e)=>{
    saveHistoryRecord(record);
    e.target.textContent = '✓ Sauvegardé';
    e.target.disabled = true;
    if(passed){
      celebrate('examPass', { emoji:'🎓', title: 'Examen blanc réussi' });
    } else if(prevRecord){
      // Cherche la plus grosse amélioration réelle, sinon signale la section la plus faible —
      // jamais les deux en même temps pour ne pas noyer le message.
      let bestDelta = null;
      SECTION_ORDER.forEach(s=>{
        const delta = scores[s].score60 - (prevRecord.scores[s] ? prevRecord.scores[s].score60 : 0);
        if(!bestDelta || delta > bestDelta.delta) bestDelta = { section:s, delta, from:prevRecord.scores[s]?prevRecord.scores[s].score60:0, to:scores[s].score60 };
      });
      if(bestDelta && bestDelta.delta >= 5){
        celebrate('quizImprovement', { emoji:'📈', title:'Progrès mesuré', params:{ from:`${bestDelta.from}/60`, to:`${bestDelta.to}/60`, delta:bestDelta.delta, section:bestDelta.section } });
      } else if(failedSections.length){
        celebrate('quizWeakSection', { emoji:'🎯', title:'Piste de travail', params:{ section: failedSections[0] } });
      }
    } else if(failedSections.length){
      celebrate('quizWeakSection', { emoji:'🎯', title:'Piste de travail', params:{ section: failedSections[0] } });
    }
    celebrateNewBadges();
  });
  panel.querySelector('#examRestart').addEventListener('click', ()=> renderExamSetup(panel));
}

// ---------- 6g. Historique ----------
function renderHistoryPanel(panel){
  const history = loadHistory();
  if(history.length === 0){
    panel.innerHTML = `<div class="kana-rule-note">Aucun examen blanc ${jlptLevel} sauvegardé pour l'instant. Passe un <b>Examen blanc</b> et clique « 💾 Sauvegarder ce résultat » pour commencer ton historique.</div>`;
    return;
  }
  const maxTotal = 180;
  const fmt = iso => new Date(iso).toLocaleDateString('fr-FR', { day:'numeric', month:'short', year:'numeric' });
  const weak = weakCategory();

  let html = `<div class="kana-rule-note"><b>${history.length} examen${history.length>1?'s':''} blanc${history.length>1?'s':''} sauvegardé${history.length>1?'s':''}.</b> ${weak ? `Catégorie à retravailler en priorité : <b>${escapeHtml(weak.cat)}</b> (${Math.round(weak.ratio*100)}% de réussite cumulée).` : ''}</div>`;

  html += `<h4 class="kana-table-title">Progression du score total</h4><div class="history-chart">`;
  history.forEach((r,i)=>{
    const h = Math.max(4, Math.round((r.total/maxTotal)*100));
    html += `<div class="history-bar" title="${fmt(r.date)} : ${r.total}/180">
      <div class="history-bar-fill ${r.passed?'pass':'fail'}" style="height:${h}%"></div>
      <span class="history-bar-label">${r.total}</span>
    </div>`;
  });
  html += `</div>`;

  html += `<h4 class="kana-table-title" style="margin-top:20px;">Détail des examens</h4>
  <div class="kana-table-wrap"><table class="gram jlpt-plan">
    <tr><th>Date</th><th>Total</th><th>Verdict</th><th>Vocabulaire</th><th>Grammaire</th><th>Oral</th></tr>
    ${history.slice().reverse().map(r=>`<tr>
      <td>${fmt(r.date)}</td>
      <td><b>${r.total}/180</b></td>
      <td>${r.passed?'✅ Réussi':'❌ Échoué'}</td>
      <td>${r.scores.Vocabulaire.score60}/60</td>
      <td>${r.scores.Grammaire.score60}/60</td>
      <td>${r.scores.Oral.score60}/60</td>
    </tr>`).join('')}
  </table></div>`;

  panel.innerHTML = html;
}

