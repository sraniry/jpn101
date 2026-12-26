# Finir les écrans jpn101 : plan

> **Pour l'exécution :** étapes en cases à cocher. Spec : `docs/superpowers/specs/2026-12-26-finir-ecrans-design.md`.

**Objectif :** corriger l'état vide des révisions, puis vérifier Parcours, examen et Apprendre dans trois modes et corriger les défauts trouvés.

## Tâche 1 : l'état vide n'affiche pas de tampon de réussite

**Fichiers :**
- Test : `tests/run.mjs` (nouveau bloc)
- Modifier : `src/util.js` (`emptyState`)

- [ ] **Étape 1 : écrire le test qui échoue**

```js
{
  const { emptyState } = await imp('src/util.js');
  ok(!emptyState('Titre', 'Texte').includes('合格'), 'état vide : pas de tampon de réussite');
}
```

- [ ] **Étape 2 : lancer les tests, vérifier l'échec**

Commande : `node tests/run.mjs`
Attendu : `✗ état vide : pas de tampon de réussite`

- [ ] **Étape 3 : corriger `emptyState`**

Remplacer `<div class="stamp">合格</div>` par une marque neutre `<div class="empty-mark" aria-hidden="true">…</div>`. Ajouter dans `styles-calm.css` une règle `.empty-mark` (cercle, bordure 1 px, couleur indigo, 48 px).

- [ ] **Étape 4 : lancer les tests, vérifier le succès**

Commande : `node tests/run.mjs`
Attendu : 0 `✗`.

- [ ] **Étape 5 : vérifier dans le navigateur**

Ouvrir `http://localhost:8000/#review` (clair et sombre). Attendu : pas de tampon 合格, une marque neutre.

## Tâche 2 : vérifier Parcours, examen et Apprendre en trois modes

**Fichiers :** aucun a priori. Chaque défaut trouvé reçoit sa propre tâche.

- [ ] **Étape 1 : Parcours**, clair, sombre, 375 px. Noter les défauts.
- [ ] **Étape 2 : examen**, onglets N5/N4, sous-onglets, clair, sombre, 375 px.
- [ ] **Étape 3 : Apprendre**, clair et 375 px (déjà vu clair en revue précédente).
- [ ] **Étape 4 : pour chaque défaut**, écrire un test si c'est du code, puis corriger et revérifier.

## Tâche 3 : vérification finale

- [ ] **Étape 1 :** `node tests/run.mjs` → 0 `✗`.
- [ ] **Étape 2 :** `for f in src/views/*.js src/*.js; do node --check "$f" || echo FAIL $f; done` → aucun FAIL.
- [ ] **Étape 3 :** relire chaque écran de la liste, dans les trois modes, avec les captures à l'appui.
- [ ] **Étape 4 :** ne rien annoncer comme fini sans ces sorties.
