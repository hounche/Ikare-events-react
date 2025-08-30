# (Objectifs & livrable) : 

- Fournir une app React type-safe (TypeScript) permettant de créer / lire / mettre à jour / supprimer des événements horodatés.
- Filtrer par texte et plage de dates, trier les éléments, compter et afficher proprement les résultats.
- Proposer une méthode reproductible pour lancer et tester l’application.

# (Méthodes de travail):
# (Approche générale):

- Kickstart minimal : boot Vite + React + TS, smoke test d’affichage, configuration propre.
- Itérations courtes : features découpées en petits incréments (store, formulaire, liste, filtres, tri).
- Feedback visuel immédiat : CSS pur, sans dépendances UI, pour itérer vite et garder la maîtrise du rendu.
- Tests ciblés : tests RTL/Vitest sur les interactions critiques (ajout, filtrage, tri).

# (Conception & architecture):

- Single Source of Truth : un store Zustand useEvents pour les données, composants dumb pour l’affichage.

- Séparation claire :

-> components/ : UI (Form, List, Item, FilterBar).

-> store/ : état applicatif (Zustand).

-> utils/ : fonctions pures (dates, matching).

- Utilitaires purs : isWithinDayRange et matchesQuery sont testables, sans dépendre du DOM.

- CSS natif : un seul App.css structuré (layout, filterbar, form, cards) + index.css minimal (reset).

- UX simple : formulaire centré, liste en cartes responsives, barre de filtres lisible, focus states.

# (Qualité & DX (Developer Experience)):

- TypeScript strict : strict: true, noEmit, jsx: react-jsx.

- Vite : démarrage instantané, HMR efficace.

- ESLint (optionnel) : règles standard React/TS (peut être activé si demandé).

- Conventions :

-> Nommage explicite (EventItem, Filters).

-> Props minimalistes, lifting state up uniquement si nécessaire.

- Accessibilité & UX

-> Labels explicites (+ htmlFor).

-> Boutons descriptifs (aria-label sur Reset).

-> Contrastes & focus visibles.

-> Clavier : ordre logique des champs, focus style.

# (Stratégie de tests):

- Vitest + @testing-library/react + jsdom.

- Tests d’intégration UI :

-> Ajout d’un événement (saisie + validation).

-> Filtrage texte / dates.

-> Tri.

-> Édition / suppression (chemins critiques).

- Philosophie : tester l’app comme un utilisateur (sélecteurs par texte/label, pas de détails d’implémentation).

# (Choix techniques):

- React 19 + TS : productif, type-safe, moderne.

- Zustand : store léger, ergonomique, sur mesure pour ce scope.

- date-fns : formatage/parse robustes sans surcharge.

- CSS pur : maîtrise visuelle, zéro dépendance CSS, lisible dans un test technique.

- Vite : DX rapide, config minimale.

Pré-requis : Node.js ≥ 18, npm ≥ 9

Installation & lancement
# 1) Installer les dépendances
npm install

# 2) Lancer en dev (HMR)
npm run dev
# -> ouvrir http://localhost:5173

# 3) Build de production
npm run build

# 4) Prévisualiser le build
npm run preview

Tests
Lancer la suite de tests
npm test
# ou en mode vitest standalone
npx vitest run --environment jsdom