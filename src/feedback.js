// Retour sensoriel : sons synthétisés (aucun fichier), vibration, pétales de sakura, « +XP ».
const KEY = 'fx-off';
export const fxEnabled = () => localStorage.getItem(KEY) !== '1';
export function setFx(on){ on ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, '1'); }
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

let ctx;
function audio(){
  if(!ctx){ const C = window.AudioContext || window.webkitAudioContext; if(!C) return null; ctx = new C(); }
  if(ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', vol = 0.11){
  const a = audio(); if(!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.03);
}
const SOUNDS = {
  ok: () => { tone(659, 0, 0.14); tone(880, 0.08, 0.22); },
  ko: () => { tone(247, 0, 0.18, 'triangle', 0.09); tone(196, 0.1, 0.26, 'triangle', 0.08); },
  level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.28)),
  done: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.34)),
};

let hl;
function buzz(ms){
  try{
    if(navigator.vibrate){ navigator.vibrate(ms); return; }
    if(!hl){
      hl = document.createElement('label'); hl.setAttribute('aria-hidden', 'true');
      hl.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
      const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', '');
      hl.appendChild(i); document.body.appendChild(hl);
    }
    hl.click();
  }catch(e){}
}

export function fx(kind){
  if(!fxEnabled()) return;
  try{ (SOUNDS[kind] || SOUNDS.ok)(); }catch(e){}
  buzz(kind === 'ko' ? 28 : 12);
}

export function petals(n = 38){
  if(!fxEnabled() || calm()) return;
  const c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:300';
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  c.width = W * dpr; c.height = H * dpr;
  document.body.appendChild(c);
  const g = c.getContext('2d'); g.scale(dpr, dpr);
  const cols = ['#f7b6c8', '#f9cfd9', '#fff0f4', '#f4a0b8'];
  const ps = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: -10 - Math.random() * 160, r: 5 + Math.random() * 6,
    vy: 230 + Math.random() * 170, vx: -30 + Math.random() * 60, rot: Math.random() * 6.28, vr: -3 + Math.random() * 6,
    ph: Math.random() * 6.28, col: cols[(Math.random() * cols.length) | 0],
  }));
  const t0 = performance.now(); let last = t0;
  (function frame(now){
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    g.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(now / 400 + p.ph) * 40) * dt; p.rot += p.vr * dt;
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = p.col;
      g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, 6.283); g.fill(); g.restore();
    });
    if(now - t0 < 3600) requestAnimationFrame(frame); else c.remove();
  })(t0);
}

export function xpPop(pts){
  if(!pts || calm()) return;
  const el = document.createElement('div');
  el.className = 'xp-pop'; el.setAttribute('aria-hidden', 'true'); el.textContent = '+' + pts + ' XP';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
