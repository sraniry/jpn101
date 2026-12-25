import { CONVERSATIONS } from '../../data/phrases.js';
import { CONV_BREAKDOWNS, CONV_ALT_BREAKDOWNS } from '../../data/conv-breakdowns.js';
import { BEGINNER_CONVS } from '../../data/beginner-convs.js';

// Dialogues très courts pour grand débutant (ids « b-… ») : ajoutés en tête de la liste partagée.
if(!CONVERSATIONS.some(c=>c.id && c.id.startsWith('b-'))) CONVERSATIONS.unshift(...BEGINNER_CONVS);

// Les décryptages sont rangés à part, par dialogue puis par index de tour :
// tour PNJ → sa réplique, tour utilisateur → le meilleur choix ; les autres choix sont
// dans CONV_ALT_BREAKDOWNS, indexés par tour puis par position du choix.
CONVERSATIONS.forEach(conv=>{
  if(!Array.isArray(conv.turns)) return;
  const byTurn = CONV_BREAKDOWNS[conv.id] || {};
  const alt = CONV_ALT_BREAKDOWNS[conv.id] || {};
  conv.turns.forEach((t, i)=>{
    const bd = byTurn[i];
    if(t.speaker === 'npc'){ if(bd && !t.breakdown) t.breakdown = bd; return; }
    (t.choices || []).forEach((c, ci)=>{
      const own = c.quality === 'best' ? bd : (alt[i] || {})[ci];
      if(own && !c.breakdown) c.breakdown = own;
    });
  });
});
import { speak, speakSequence } from '../tts.js';
import { escapeHtml, kanaToRomaji } from '../util.js';
import { planMark, registerStudyActivity, getConvDone, markConvDone, recordAnswer } from '../storage.js';
import { celebrate } from '../encouragement.js';
import { celebrateNewBadges } from '../badges.js';

// Lecture audio d'un dialogue entier (entraînement de l'oreille). Retoucher 🎧 arrête la lecture.
let listeningId = null;
function playFullDialogue(conv){
  // 2e appui sur 🎧 = stop (si la lecture est en cours) ; sinon on relance depuis le début.
  if(listeningId === conv.id && (speechSynthesis.speaking || speechSynthesis.pending)){ speechSynthesis.cancel(); listeningId = null; return; }
  listeningId = conv.id;
  const parts = conv.turns.map(t=>{
    if(t.speaker === 'npc') return { text:t.jp, pitch:0.9 };
    const best = (t.choices || []).find(c=>c.quality==='best') || (t.choices || [])[0];
    return best ? { text:best.jp, pitch:1.2 } : null;
  }).filter(Boolean);
  speakSequence(parts, 0.85);
}

// ---------- conversation simulator ----------
let convState = null; // {convId, turnIdx}

// Routing direct : ouvre un dialogue précis par son id (utilisé par l'onglet Aujourd'hui)
export function openConversation(id){
  const conv = CONVERSATIONS.find(c=>c.id === id && Array.isArray(c.turns));
  if(!conv){ renderConversationList(); return; }
  convState = { convId:id, turnIdx:0 };
  renderConversationStage();
}

export function renderConversationList(){
  const area = document.getElementById('conversationArea');
  try {
    const valid = CONVERSATIONS.filter(c => c.id && Array.isArray(c.turns));
    if(valid.length === 0){
      area.innerHTML = `<div class="skills-intro" style="color:#c0392b;">⚠️ Aucun dialogue chargé (CONVERSATIONS vide ou corrompu). Fais Cmd+Shift+R pour vider le cache.</div>`;
      return;
    }
    const done = getConvDone();
    const doneHere = valid.filter(c=>done.includes(c.id)).length;
    let html = `<div class="skills-intro">Mini-dialogues guidés : choisis la réponse la plus naturelle à chaque tour. C'est de la <b>production active</b> — la façon la plus efficace de préparer une vraie conversation.</div>`;
    html += `<div class="conv-progress">
      <div class="conv-progress-head"><span><b>${doneHere}</b> / ${valid.length} dialogues terminés</span><span>${Math.round((doneHere/valid.length)*100)} %</span></div>
      <div class="today-track"><div class="today-track-fill" style="width:${(doneHere/valid.length)*100}%"></div></div>
    </div>`;
    const card = c=>{
      const isDone = done.includes(c.id);
      return `<div class="conv-pick ${isDone?'is-done':''}" data-id="${c.id}">
        <div><h4>${isDone?'✓ ':''}${c.icon} ${escapeHtml(c.title)}</h4><p>${escapeHtml(({A0:'Tout début',A1:'Débutant',A2:'Élémentaire'})[c.level] || c.level)} · ${c.turns.filter(t=>t.speaker==='user').length} prises de parole</p></div>
        <div class="conv-actions"><button class="conv-listen" data-id="${c.id}" title="Écouter le dialogue en entier">🎧</button><span class="conv-badge">${isDone?'Rejouer':'Commencer'}</span></div>
      </div>`;
    };
    const beg = valid.filter(c=>c.id.startsWith('b-')), adv = valid.filter(c=>!c.id.startsWith('b-'));
    if(beg.length){
      html += `<h4 class="conv-group">🌱 Pour commencer — très courts, phrases simples</h4><div class="conv-list">${beg.map(card).join('')}</div>`;
      html += `<details class="conv-adv"><summary><b>📚 Plus avancés (${adv.length})</b> — quand les premiers te semblent faciles</summary><div class="conv-list">${adv.map(card).join('')}</div></details>`;
    } else html += `<div class="conv-list">${adv.map(card).join('')}</div>`;
    area.innerHTML = html;
    wireBreakdownToggles(area);
    area.querySelectorAll('.conv-pick').forEach(el=> el.addEventListener('click', ()=>{
      convState = {convId: el.dataset.id, turnIdx: 0}; renderConversationStage();
      const c0 = CONVERSATIONS.find(c=>c.id === el.dataset.id), t0 = c0 && c0.turns[0];
      if(t0 && t0.speaker === 'npc') speak(t0.jp, 0.85); // dans le tap : obligatoire sur iPhone
    }));
    area.querySelectorAll('.conv-listen').forEach(b=> b.addEventListener('click', e=>{
      e.stopPropagation();
      const conv = valid.find(c=>c.id === b.dataset.id);
      if(conv) playFullDialogue(conv);
    }));
  } catch(err) {
    area.innerHTML = `<div class="skills-intro" style="color:#c0392b;">⚠️ Erreur : ${escapeHtml(String(err && err.message))}. Fais Cmd+Shift+R pour vider le cache.</div>`;
    console.error('renderConversationList:', err);
  }
}
function renderConversationStage(){
  const area = document.getElementById('conversationArea');
  const conv = CONVERSATIONS.find(c=>c.id === convState.convId);
  const turn = conv.turns[convState.turnIdx];
  if(!turn){
    const firstTime = !getConvDone().includes(conv.id);
    planMark('conv', 1); // compteur (objectif 2/jour), plus un simple booléen
    markConvDone(conv.id);      // trace permanente : alimente la barre de progression et les badges
    registerStudyActivity();     // un dialogue terminé compte dans la série quotidienne
    // Le toast ne sort qu'à la première réussite d'un dialogue donné — le rejouer pour
    // essayer d'autres réponses (suggéré juste en dessous) ne doit pas re-déclencher le même mot.
    // Le message reflète les vrais choix faits (qualité best/ok/weak), pas un texte générique.
    if(firstTime){
      const qualities = Object.values(conv._chosen || {}).map(ch => ch.quality);
      const bestCount = qualities.filter(q => q === 'best').length;
      const weakCount = qualities.filter(q => q === 'weak').length;
      let context = 'dialogue';
      if(qualities.length >= 2 && bestCount === qualities.length) context = 'dialogueBest';
      else if(weakCount >= 2 || (qualities.length && weakCount / qualities.length >= 0.4)) context = 'dialogueWeak';
      celebrate(context, { emoji:'💬', title: 'Dialogue terminé' });
    }
    celebrateNewBadges();
    area.innerHTML = `<div class="conv-done"><div class="stamp" style="margin:0 auto 14px;">合格</div><h3 style="font-family:'Shippori Mincho',serif;color:var(--indigo-deep);">Dialogue terminé !</h3><p style="color:#5f574d;font-size:13.5px;">Rejoue-le pour essayer d'autres réponses, ou choisis un autre dialogue.</p></div>${recapHtml(conv)}<div class="conv-done" style="border:none;box-shadow:none;background:none;padding-top:0"><button class="continue-btn" id="convBackBtn" style="margin-top:16px;">← Tous les dialogues</button></div>`;
    document.getElementById('convBackBtn').addEventListener('click', renderConversationList);
    return;
  }
  const userTotal = conv.turns.filter(t => t.speaker === 'user').length;
  let html = (convState.turnIdx === 0 && (conv.grammar || []).length) ? `<details class="conv-preview" open><summary>👀 Avant de commencer : ce que tu vas voir</summary>${conv.grammar.map(g => `<div class="gram-card"><b>${escapeHtml(g.pattern)}</b><span>${escapeHtml(g.explain)}</span></div>`).join('')}</details>` : '';
  html += `<div class="conv-stage-head">
    <span>${conv.icon} ${escapeHtml(conv.title)}</span>
    <span class="conv-turn-count">ta réponse ${Math.min(userTotal, conv.turns.slice(0, convState.turnIdx).filter(t => t.speaker === 'user').length + 1)} / ${userTotal}</span>
  </div>
  <div class="today-track conv-turn-track"><div class="today-track-fill" style="width:${(convState.turnIdx/conv.turns.length)*100}%"></div></div>
  <div class="conv-stage">`;
  // show prior turns as resolved bubbles
  for(let i=0;i<convState.turnIdx;i++){
    html += renderResolvedTurn(conv.turns[i], conv._chosen ? conv._chosen[i] : null);
  }
  if(turn.speaker === 'npc'){
    html += bubbleHtml('npc', turn.jp, turn.romaji, turn.fr, turn.breakdown);
    html += `</div><div class="conv-nav-row"><button class="conv-back" id="convExit">← Quitter</button><button class="continue-btn" id="convNext">Continuer</button></div>`;
    area.innerHTML = html;
    document.getElementById('convNext').addEventListener('click', ()=>{
      convState.turnIdx++; renderConversationStage();
      const nt = conv.turns[convState.turnIdx];
      if(nt && nt.speaker === 'npc') speak(nt.jp, 0.85); // synchrone, dans le geste (iPhone)
    });
    document.getElementById('convExit').addEventListener('click', renderConversationList);
    wireBreakdownToggles(area);
    
  } else {
    html += `<div class="conv-choices" id="convChoices">`;
    turn.choices.forEach((ch, idx)=>{
      html += `<button class="conv-choice-btn" data-idx="${idx}"><span class="cc-jp">${escapeHtml(ch.jp)}</span><span class="rj-inline">${escapeHtml(ch.romaji)}</span> — ${escapeHtml(ch.fr)}</button>`;
    });
    html += `</div></div><div class="conv-nav-row"><button class="conv-back" id="convExit">← Quitter</button><div></div></div>`;
    area.innerHTML = html;
    document.getElementById('convExit').addEventListener('click', renderConversationList);
    setTimeout(()=>{ const c = document.getElementById('convChoices'); if(c) c.scrollIntoView({ block:'nearest' }); }, 40);
    area.querySelectorAll('.conv-choice-btn').forEach(b=>{
      b.addEventListener('click', ()=>{
        const ch = turn.choices[parseInt(b.dataset.idx,10)];
        speak(ch.jp, 0.85);
        {
          const best = turn.choices.find(c => c.quality === 'best') || turn.choices[0], prev = conv.turns[convState.turnIdx - 1];
          recordAnswer('dialogue', conv.id + ':' + convState.turnIdx, ch.quality === 'best', { q: `${conv.title} : ${prev && prev.fr ? '« ' + prev.fr + ' » — ' : ''}que réponds-tu ?`, ok: best.jp, choices: turn.choices.map(c => c.jp), explain: ch.feedback, say: best.jp, chosen: ch.jp });
        }
        const cls = ch.quality === 'best' ? 'best' : (ch.quality === 'ok' ? 'ok' : 'weak');
        const label = ch.quality === 'best' ? '✓ Le plus naturel' : (ch.quality === 'ok' ? '≈ Ça marche' : '○ Trop littéral / pas idéal');
        const fb = document.createElement('div'); fb.className = 'conv-feedback '+cls; fb.innerHTML = `<b>${label}</b><br>${escapeHtml(ch.feedback)}${ch.breakdown && ch.breakdown.length ? '<hr class="cbd-sep">'+breakdownSnippet(ch.breakdown) : ''}`;
        document.getElementById('convChoices').appendChild(fb);
        wireBreakdownToggles(fb);
        area.querySelectorAll('.conv-choice-btn').forEach(x=>{ x.disabled = true; if(ch.quality !== 'best' && turn.choices[parseInt(x.dataset.idx,10)].quality === 'best'){ x.classList.add('is-best'); x.style.outline = '3px solid #5b6a4d'; x.style.background = '#eef3e8'; x.insertAdjacentHTML('afterbegin', '<b style="display:block;font-size:12px;color:#3f4d34">✓ La meilleure réponse</b>'); } });
        conv._chosen = conv._chosen || {}; conv._chosen[convState.turnIdx] = ch;
        const nextBtn = document.createElement('button'); nextBtn.className='continue-btn sticky-cta'; nextBtn.style.marginTop='14px'; nextBtn.textContent='Continuer';
        nextBtn.addEventListener('click', ()=>{
          convState.turnIdx++; renderConversationStage();
          const nt = conv.turns[convState.turnIdx];
          if(nt && nt.speaker === 'npc') speak(nt.jp, 0.85);
        });
        if(ch.quality !== 'best'){ const retry = document.createElement('button'); retry.type='button'; retry.className='conv-back'; retry.style.marginLeft='8px'; retry.textContent='↺ Réessayer ce tour'; retry.addEventListener('click', ()=>{ delete conv._chosen[convState.turnIdx]; renderConversationStage(); }); document.getElementById('convChoices').appendChild(retry); }
        document.getElementById('convChoices').appendChild(nextBtn);
        setTimeout(()=> nextBtn.scrollIntoView({ block:'nearest', behavior:'smooth' }), 60);
      });
    });
  }
}
function chunkRomaji(ch){
  if(!/^[\u3040-\u30ffー・、。？！ ]+$/.test(ch || '')) return '';
  // sépare les petits mots collés (です, か, particules finales) pour que le romaji se lise
  let t = ch.replace(/(ください|です|でした|ですか|ますか|ません|ます)$/,' $1').replace(/([^\sはをがもにでのへと])(は|を|が|も|に|で|の|へ|と)(?=$|\s)/g,(m,a,b)=>a+' '+b).replace(/([^\s])(か)$/,'$1 $2');
  t = t.trim().split(/\s+/).map(w => w === 'は' ? 'wa' : (w === 'を' ? 'o' : (w === 'へ' ? 'e' : kanaToRomaji(w)))).join(' ');
  try{ const r = t; return r ? `<small class="cbd-rj">${escapeHtml(r)}</small>` : ''; }catch(e){ return ''; }
}
// Récapitulatif de fin : tous les mots / structures vus dans le dialogue, sans doublon.
function grammarHtml(conv){
  if(!(conv.grammar || []).length) return '';
  return `<h4>🧩 La grammaire de ce dialogue</h4>` + conv.grammar.map(g => `<div class="gram-card"><b>${escapeHtml(g.pattern)}</b><span>${escapeHtml(g.explain)}</span>${g.example ? `<em>${escapeHtml(g.example)}</em>` : ''}</div>`).join('') + `<h4 style="margin-top:14px">📝 Le vocabulaire</h4>`;
}
function recapHtml(conv){
  const seen = new Set(), rows = [];
  const add = bd => (bd || []).forEach(b => { if(b && b.chunk && !seen.has(b.chunk)){ seen.add(b.chunk); rows.push(b); } });
  conv.turns.forEach((t, i) => {
    if(t.speaker === 'npc') add(t.breakdown);
    else { const ch = conv._chosen && conv._chosen[i]; const best = (t.choices || []).find(c => c.quality === 'best'); add((ch && ch.breakdown) || (best && best.breakdown)); }
  });
  (conv.vocab || []).forEach(b => { if(!seen.has(b.chunk)){ seen.add(b.chunk); rows.push(b); } });
  if(!rows.length && !(conv.grammar || []).length) return '';
  return `<div class="conv-recap">${grammarHtml(conv)}<p class="conv-recap-sub">${rows.length} mots ou structures. Relis-les : c'est ça que tu pourras réutiliser ailleurs.</p>
    ${rows.map(b => `<div class="cbd-row"><span class="cbd-chunk">${escapeHtml(b.chunk)}${chunkRomaji(b.chunk)}</span><span class="cbd-role">${escapeHtml(b.role)}</span>${b.tip ? `<span class="cbd-tip">${escapeHtml(b.tip)}</span>` : ''}</div>`).join('')}</div>`;
}
function breakdownSnippet(breakdown){
  if(!breakdown || !breakdown.length) return '';
  const rows = breakdown.map(b=>`<div class="cbd-row">
    <span class="cbd-chunk">${escapeHtml(b.chunk)}${chunkRomaji(b.chunk)}</span>
    <span class="cbd-role">${escapeHtml(b.role)}</span>
    ${b.tip ? `<span class="cbd-tip">${escapeHtml(b.tip)}</span>` : ''}
  </div>`).join('');
  return `<div class="conv-breakdown"><div class="cbd-title">🔍 Mot à mot : vocabulaire et grammaire</div>${rows}</div><button class="conv-bd-toggle" type="button">🔼 Masquer l'explication</button>`;
}
function wireBreakdownToggles(container){
  container.querySelectorAll('.conv-bd-toggle').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const bd = btn.previousElementSibling;
      const open = bd.style.display !== 'none';
      bd.style.display = open ? 'none' : 'block';
      btn.textContent = open ? '🔍 Voir l\'explication' : '🔼 Masquer l\'explication';
    });
  });
}
function bubbleHtml(who, jp, romaji, fr, breakdown){
  return `<div class="bubble ${who}">${escapeHtml(jp)} <button class="bubble-audio" data-jp="${escapeHtml(jp)}">🔊</button><span class="b-romaji">${escapeHtml(romaji)}</span><span class="b-fr">${escapeHtml(fr)}</span>${breakdownSnippet(breakdown)}</div>`;
}
function renderResolvedTurn(turn, chosen){
  if(turn.speaker === 'npc') return bubbleHtml('npc', turn.jp, turn.romaji, turn.fr, turn.breakdown);
  if(chosen) return bubbleHtml('user', chosen.jp, chosen.romaji, chosen.fr, chosen.breakdown);
  return '';
}
