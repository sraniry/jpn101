// Étiquettes japonaises des fonctions de l'appli : kanji + romaji, affichées au-dessus du français.
// Le romaji suit le réglage « Romaji » (classe rj-inline).
import { kanaToRomaji } from './util.js';

// [japonais, lecture en kana (pour le romaji)]
const BY_VIEW = {
  today: ['今日', 'きょう'], path: ['道のり', 'みちのり'], learn: ['学ぶ', 'まなぶ'], speak: ['話す', 'はなす'], me: ['私', 'わたし'],
  kana: ['仮名', 'かな'], kanji: ['漢字', 'かんじ'], lessons: ['文法レッスン', 'ぶんぽう れっすん'], grammar: ['文法まとめ', 'ぶんぽう まとめ'],
  reading: ['看板を読む', 'かんばんを よむ'], texts: ['短い文章', 'みじかい ぶんしょう'], jlpt: ['日本語能力試験', 'にほんご のうりょく しけん'],
  conversation: ['会話', 'かいわ'], menus: ['メニューと京都', 'めにゅーと きょうと'], listening: ['聞き取り', 'ききとり'],
  review: ['復習', 'ふくしゅう'], add: ['カードと保存', 'かーどと ほぞん'], skills: ['場面', 'ばめん'], progress: ['進歩', 'しんぽ'],
  mistakes: ['間違い', 'まちがい'], tips: ['コツ', 'こつ'], help: ['使い方', 'つかいかた'],
};
// Cartes qui partagent un même écran : repérées par leur titre français.
const BY_TITLE = {
  'Kanji qui se ressemblent': ['似ている漢字', 'にている かんじ'],
  'Prononciation': ['発音', 'はつおん'],
  'Kyoto-ben & savoir-vivre': ['京都弁とマナー', 'きょうとべん と まなー'],
  'Panneaux & formulaires': ['看板と書類', 'かんばんと しょるい'],
  'Astuces & leçons de prof': ['先生のコツ', 'せんせいの こつ'],
};
const html = e => e ? `<span class="jp-label"><span class="jp-k" lang="ja">${e[0]}</span><span class="rj-inline">${kanaToRomaji(e[1])}</span></span>` : '';
export const jpView = v => html(BY_VIEW[v]);
export const jpTitle = (title, view) => html(BY_TITLE[title] || BY_VIEW[view]);
export const jpStep = id => id === 'challenge' ? html(['今日の挑戦', 'きょうの ちょうせん']) : '';
