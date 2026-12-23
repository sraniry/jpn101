// Objectif : JLPT N4 d'ici fin avril 2027. Quatre blocs datés, un lieu de Kyoto par bloc.
export const GOAL_DATE = '2027-04-30';
export const BLOCKS = [
  { id: 'n5', place: 'Fushimi Inari', img: 'torii', title: 'Verrouiller le N5', from: '2026-12-26', to: '2027-01-24',
    plan: '4 kanji, 8 mots, 1 point de grammaire par jour' },
  { id: 'kv', place: 'Arashiyama', img: 'bamboo', title: 'Kanji et mots du N4', from: '2027-01-25', to: '2027-03-07',
    plan: '5 kanji, 10 mots, 1 point de grammaire par jour' },
  { id: 'gr', place: 'Gion', img: 'gion', title: 'Grammaire du N4', from: '2027-03-08', to: '2027-04-11',
    plan: '2 points de grammaire, 1 écoute, 1 texte par jour' },
  { id: 'ex', place: 'Kiyomizu-dera', img: 'kiyomizu', title: 'Examens blancs', from: '2027-04-12', to: '2027-04-30',
    plan: 'Un examen complet tous les 4 à 5 jours, puis correction' },
];
const DAY = 86400000;
const t = s => new Date(s + 'T00:00:00').getTime();
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

export function daysLeft(){ return Math.max(0, Math.round((t(GOAL_DATE) - startOfToday()) / DAY)); }
export function blockState(b){
  const now = startOfToday(), a = t(b.from), z = t(b.to);
  if(now > z) return 'done';
  if(now >= a) return 'now';
  return 'next';
}
export function currentBlock(){
  return BLOCKS.find(b => blockState(b) === 'now') || (startOfToday() < t(BLOCKS[0].from) ? BLOCKS[0] : BLOCKS[BLOCKS.length - 1]);
}
export function blockPct(b){
  const now = startOfToday(), a = t(b.from), z = t(b.to);
  return Math.max(0, Math.min(100, Math.round(((now - a) / (z - a)) * 100)));
}
export const fmtDay = s => new Date(s + 'T00:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
export const img = name => `img/${name}.jpg`;
