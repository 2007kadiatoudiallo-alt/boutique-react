# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

Dans l'Atelier 1, il fallait appeler manuellement afficherPanier() ou afficherCatalogue() à chaque modification de l'interface (au chargement de la page, après un ajout, après un retrait et après un filtrage). Dans l'Atelier 2, on ne les appelle aucune fois : React met à jour l'affichage automatiquement dès que l'état (panier, recherche, categorie) change.


Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont identiques dans les deux ateliers. Ils contiennent uniquement les types, les données du catalogue, le formatage des prix et la logique métier du panier, qui ne dépendent pas de la manière d'afficher l'interface.

Citez un avantage de React que vous avez ressenti, et une difficulté
Avantage : l'interface se synchronise automatiquement avec l'état, ce qui évite de manipuler le DOM à la main et de risquer des oublis d'affichage.
Difficulté : bien gérer la remontée d'état entre App et les composants enfants, et respecter le typage strict des props et des callbacks en TypeScript.