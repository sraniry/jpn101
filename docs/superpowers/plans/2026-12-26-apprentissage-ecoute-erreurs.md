# Apprentissage : écoute et erreurs espacées — plan

> Spec : validée dans la conversation (voix du téléphone, 3 choix, jauge /60, erreurs revues à 1 / 3 / 7 jours).

**Objectif :** réduire les choix d'écoute à 3, afficher une jauge écoute /60 avec seuil, et faire revenir les erreurs à 1, 3 et 7 jours.

**Déjà présent (ne pas refaire) :** lecture vocale (`src/tts.js`), journal d'erreurs (`recordAnswer`, `openMistakes`), bouton « Retravailler » (`src/views/progress.js`).

**Contraintes globales**
- Seuil écoute N4 : 19/60. Source tierce (Preply, italki), à confirmer sur jlpt.jp.
- Pas de dépendance npm. Tests : `node tests/run.mjs`, 0 ✗.
- Sauvegarde : incrémenter `sw.js` à chaque sortie.

## Tâche 1 — logique pure (`src/listen-logic.js`)

- `buildChoices(correct, distractors, n = 3, rng = Math.random)` → tableau de `{label, ok}` de longueur `n`. Contient exactement une bonne réponse. Pas de doublon.
- `nextDueDays(streak)` → `1` si `streak` = 0, `3` si 1, `7` si ≥ 2.
- `isDue(entry, today)` → `true` si `!entry.due` ou `entry.due <= today`. Dates au format `YYYY-MM-DD`.
- `listenGauge(history)` → `{score, max: 60, pass: 19, passed}` où `history` = tableau de booléens (30 derniers), `score = correct * 2`.

Tests écrits d'abord (dans `tests/run.mjs`), vus en rouge, puis codés.

## Tâche 2 — erreurs espacées (`src/storage.js`)

- `recordAnswer` : à chaque erreur, `e.due = aujourd'hui + nextDueDays(0)`. À chaque bonne réponse sur une erreur ouverte, `e.due = aujourd'hui + nextDueDays(e.streak)`.
- `openMistakes()` inchangé. Ajout `dueMistakes(today)` = erreurs ouvertes avec `isDue`.

## Tâche 3 — UI

- `src/views/progress.js` : « Retravailler » prend d'abord les `dueMistakes`, puis complète avec les autres ouvertes.
- `src/views/listening.js` : 3 choix (au lieu de 4) via `buildChoices`. Jauge `listenGauge` affichée en tête. Historique : `meta.listenHistory` (30 max), alimenté à chaque réponse d'écoute.

## Tâche 4 — vérification

- Tests : 0 ✗.
- Syntaxe `node --check` sur les fichiers modifiés.
- Navigateur Mac : écoute 3 choix, jauge visible, retravailler ouvre les dues.
- Non vérifié : rendu iPhone (voix ja-JP selon l'appareil).
