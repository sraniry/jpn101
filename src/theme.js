// Thème : clair par défaut ; « auto » (suit le système) et « sombre » sont des options dans Moi. Choix gardé dans localStorage « theme ».
const KEY = 'theme';
const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
const COLORS = { dark: '#1B1814', light: '#3d4a5c' };

export const getTheme = () => { const t = localStorage.getItem(KEY); return t === 'dark' || t === 'auto' ? t : 'light'; };

function apply(){
  const mode = getTheme();
  const shown = mode === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : mode;
  const root = document.documentElement;
  root.dataset.theme = shown;
  root.dataset.themeMode = mode;
  const m = document.querySelector('meta[name=theme-color]');
  if(m) m.setAttribute('content', COLORS[shown]);
}

export function initTheme(){
  apply();
  if(mq && mq.addEventListener) mq.addEventListener('change', () => { if(getTheme() === 'auto') apply(); });
}

export function setTheme(mode){
  localStorage.setItem(KEY, mode === 'dark' || mode === 'auto' ? mode : 'light');
  apply();
}

const CHOICES = [['light', 'Clair'], ['dark', 'Sombre'], ['auto', 'Auto']];
export function themeToggleHtml(){
  const cur = getTheme();
  return `<div class="theme-toggle" role="radiogroup" aria-label="Thème de l'appli"><span class="tt-label">Thème</span>${CHOICES.map(([v, l]) =>
    `<button type="button" role="radio" aria-checked="${cur === v}" data-theme-choice="${v}" class="${cur === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
}

export function wireThemeToggle(root){
  root.querySelectorAll('[data-theme-choice]').forEach(b => b.addEventListener('click', () => {
    setTheme(b.dataset.themeChoice);
    root.querySelectorAll('[data-theme-choice]').forEach(x => {
      const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on));
    });
  }));
}
