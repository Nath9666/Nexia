# Nexia — Entertainment Tracking & Recommendation Platform

> "Track. Understand. Discover."
> "From games to stories, everything connects."

## 🎯 Vision

Nexia est une plateforme cross-media permettant de :

-   Suivre la consommation de divertissements (livres, animés, mangas, manwha, films, séries, jeux vidéo)
-   Analyser le temps de divertissement
-   Centraliser l'historique personnel
-   Générer des recommandations intelligentes cross-media via un système de tags

## 📁 Structure du Projet

```
nexia/
├── apps/
│   ├── mobile/          # React Native (Expo)
│   └── web/             # React.js (à venir)
├── backend/
│   ├── prisma/          # Database schema
│   └── src/
│       ├── config/      # Configuration
│       ├── controllers/ # Request handlers
│       ├── middlewares/ # Express middlewares
│       ├── routes/      # API routes
│       ├── services/    # Business logic
│       ├── types/       # TypeScript types
│       └── utils/       # Utilities
└── docs/                # Documentation
```

## 🛠 Stack Technique

### Frontend

-   **Mobile**: React Native (Expo)
-   **Web**: React.js (à venir)

### Backend

-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: PostgreSQL
-   **ORM**: Prisma

### Services

-   **Auth**: Firebase Authentication
-   **Hosting**: Railway

### APIs Externes

-   🎮 **Jeux**: RAWG API
-   🎬 **Films/Séries**: TMDB API
-   📺 **Anime/Manga**: Jikan API (MyAnimeList)
-   📚 **Livres**: Google Books API

## 🚀 Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configure .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

### Mobile

```bash
cd apps/mobile
npm install
npm start
```

## 📱 Fonctionnalités

### Core

-   ✅ Authentification Firebase
-   ✅ Tracking multi-média
-   ✅ Recherche unifiée
-   ✅ Système de tags

### Stats

-   📊 Temps par jour/semaine/mois
-   📈 Répartition par type de média
-   🗓 Heatmap d'activité
-   🏷 Genres favoris

### Recommandations

-   🎯 Basées sur les tags
-   🔀 Cross-media (ex: jeu → film similaire)
-   ⭐ Score de similarité

## 🔐 API Endpoints

| Méthode | Endpoint                  | Description            |
| ------- | ------------------------- | ---------------------- |
| POST    | `/api/v1/auth/register`   | Inscription            |
| GET     | `/api/v1/auth/profile`    | Profil utilisateur     |
| GET     | `/api/v1/search`          | Recherche multi-source |
| GET     | `/api/v1/tracking`        | Liste de suivi         |
| POST    | `/api/v1/tracking`        | Ajouter au suivi       |
| GET     | `/api/v1/stats`           | Statistiques           |
| GET     | `/api/v1/recommendations` | Recommandations        |

## 📋 Roadmap

### Phase 1 — Core ✅

-   Auth Firebase
-   Tracking média
-   Connexion TMDB
-   Stats basiques

### Phase 2 — Multi-media

-   [ ] RAWG integration
-   [ ] Jikan integration
-   [ ] Google Books integration
-   [ ] Normalisation des données

### Phase 3 — Recommandations

-   [ ] Système de tags avancé
-   [ ] Algorithme de similarité
-   [ ] Cross-media engine

### Phase 4 — Intelligence

-   [ ] Profils utilisateurs
-   [ ] Personnalisation
-   [ ] ML recommendations

## 📜 Git Convention

### Branches

-   `main` → production
-   `dev` → développement
-   `feature/*` → nouvelles features
-   `fix/*` → corrections

### Commits

-   `feat:` nouvelle fonctionnalité
-   `fix:` correction de bug
-   `refactor:` refactorisation
-   `docs:` documentation
-   `chore:` maintenance

## 📄 License

MIT © Nexia Team
