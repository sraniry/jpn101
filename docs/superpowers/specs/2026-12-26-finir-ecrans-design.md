# Finir les écrans jpn101 : design

**Intention :** que chaque écran de jpn101 marche et se lise, en clair, en sombre et sur iPhone (375 px). Pourquoi : les écrans restés non vérifiés (révisions, examen, Parcours) sont là où Sandrine passe son temps. Un écran cassé coûte plus qu'une fonction absente.

**Succès :** chaque écran de la liste ci-dessous a été ouvert dans les trois modes ; chaque défaut trouvé est corrigé, et ceux qui relèvent du code ont un test écrit avant la correction.

## Périmètre
- Révisions (`review.js`, « Réviser mes phrases ») et état vide.
- Parcours (`path.js`).
- Examen et quiz (`jlpt.js`).
- Apprendre (`hubs.js`) et Aujourd'hui, en iPhone.

## Hors périmètre
- Nouvelles fonctions (c'est le projet 2).
- Sécurité et console Firebase (projet 3).
- Refonte visuelle : le design est fixé par la revue du 26 décembre.

## Approches
1. **Vérifier écran par écran, corriger au fil de l'eau (retenu).** Simple, chaque correction est petite et testée.
2. Écrire des tests de bout en bout avant tout. Plus robuste, mais l'appli n'a pas de cadre de test navigateur ; ça ajouterait une dépendance. Écarté.
3. Tout refaire. Écarté : le design est déjà validé.

## Défauts déjà trouvés
- **État vide des révisions :** `emptyState()` (`src/util.js:67`) pose toujours un tampon 合格 (« réussi ») sur un écran où rien n'est fait. Trompeur. Corrigé par un test : `emptyState` ne doit jamais contenir 合格.

## Décisions de ma part (à relire)
- Le tampon 合格 reste réservé aux réussites (`conv-done`).
- L'état vide prend une icône neutre à la place du tampon.

## Ce qui reste à décider par Sandrine
- Rien d'ouvert pour ce projet.

## Limites de la vérification
- Je ne peux pas tester sur ton iPhone réel. Je simule 375 px.
- Les données de révision ne sont pas disponibles en local : je vérifie l'état vide, pas une carte réelle, sauf si tu importes le pack A0 → A2.
