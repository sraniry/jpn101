// Logique pure : écoute (3 choix, jauge /60) et erreurs espacées (1 / 3 / 7 jours).
// Aucun accès au DOM ni au stockage : testable sous Node.

export const LISTEN_MAX = 60;
// Seuil N4 : 19/60 selon des sites tiers (Preply, italki). À confirmer sur jlpt.jp.
export const LISTEN_PASS = 19;

// Mélange de Fisher-Yates avec rng injecté (tests déterministes).
function shuffle(arr, rng){
  const a = [...arr];
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Une bonne réponse + (n-1) distracteurs uniques, mélangés.
export function buildChoices(correct, distractors, n = 3, rng = Math.random){
  const pool = [...new Set(distractors.filter(d => d !== correct))];
  const picked = shuffle(pool, rng).slice(0, n - 1);
  return shuffle([correct, ...picked], rng).map(label => ({ label, ok: label === correct }));
}

// Délai avant revoir, en jours, selon le nombre de bonnes réponses d'affilée.
export function nextDueDays(streak){
  if(streak >= 2) return 7;
  if(streak === 1) return 3;
  return 1;
}

// Une erreur est à revoir si elle n'a pas de date ou si la date est atteinte.
// Dates au format YYYY-MM-DD : la comparaison de chaînes suit l'ordre chronologique.
export function isDue(entry, today){
  return !entry.due || entry.due <= today;
}

// Jauge écoute sur 60 : history = dernières réponses (true = bonne), 30 max.
export function listenGauge(history){
  const correct = history.filter(Boolean).length;
  const score = correct * 2;
  return { score, max: LISTEN_MAX, pass: LISTEN_PASS, passed: score >= LISTEN_PASS };
}
