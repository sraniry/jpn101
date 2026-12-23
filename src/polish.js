// Finitions : mascotte et pétales sur les écrans de fin de séance, sans modifier chaque vue.
import { kitsune } from './mascot.js';
import { fx, petals } from './feedback.js';

function enhance(box){
  if(box.dataset.fox) return;
  box.dataset.fox = '1';
  const win = !!box.querySelector('.stamp');
  box.insertAdjacentHTML('afterbegin', `<div class="done-fox">${kitsune(win ? 'happy' : 'neutral', 84)}</div>`);
  if(win){ fx('done'); petals(46); }
}
new MutationObserver(muts => {
  for(const m of muts) for(const n of m.addedNodes){
    if(n.nodeType !== 1) continue;
    if(n.classList.contains('conv-done')) enhance(n);
    else n.querySelectorAll && n.querySelectorAll('.conv-done').forEach(enhance);
  }
}).observe(document.body, { childList: true, subtree: true });
