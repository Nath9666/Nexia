# Nexia Web App

Application web React pour Nexia - Track. Understand. Discover.

## Technologies

-   **React 18** avec TypeScript
-   **Vite** pour le bundling et dev server
-   **TailwindCSS** pour le styling
-   **React Router v6** pour le routing
-   **Zustand** pour le state management
-   **Framer Motion** pour les animations
-   **Recharts** pour les graphiques
-   **Lucide React** pour les icônes
-   **Firebase** pour l'authentification

## Installation

```bash
cd apps/web
npm install
```

## Configuration

Créez un fichier `.env` à partir de `.env.example`:

```bash
cp .env.example .env
```

Variables requises:

-   `VITE_API_URL` - URL de l'API backend
-   `VITE_FIREBASE_*` - Configuration Firebase

## Développement

```bash
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## Build

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`.

## Structure

```
src/
├── components/         # Composants réutilisables
│   ├── ui/            # Composants UI de base
│   └── ...
├── config/            # Configuration (Firebase, constantes)
├── layouts/           # Layouts de page
├── pages/             # Pages de l'application
│   └── auth/          # Pages d'authentification
├── services/          # Services API
├── store/             # Stores Zustand
└── types/             # Types TypeScript
```

## Design System

-   **Couleurs principales**: Indigo (#6366f1) et Violet (#8b5cf6)
-   **Fond**: #0f0f23 (très sombre)
-   **Surface**: #1a1a2e
-   **Police**: Inter
-   **Border radius**: 12px pour les cartes, 8px pour les boutons
