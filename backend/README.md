# Nexia Backend

Backend API for Nexia - Entertainment Tracking & Recommendation Platform.

## Stack

-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: PostgreSQL
-   **ORM**: Prisma
-   **Authentication**: Firebase Admin SDK

## Getting Started

### Prerequisites

-   Node.js >= 18
-   PostgreSQL database
-   Firebase project

### Installation

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Start development server
npm run dev
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
DATABASE_URL="postgresql://..."
FIREBASE_PROJECT_ID="..."
TMDB_API_KEY="..."
RAWG_API_KEY="..."
GOOGLE_BOOKS_API_KEY="..."
```

## API Endpoints

### Authentication

-   `POST /api/v1/auth/register` - Register new user
-   `GET /api/v1/auth/profile` - Get current user profile
-   `GET /api/v1/auth/check` - Check if user exists

### Media

-   `GET /api/v1/media` - Get all media
-   `GET /api/v1/media/:id` - Get media by ID
-   `GET /api/v1/media/tags` - Get all tags

### Tracking

-   `POST /api/v1/tracking` - Add to tracking
-   `GET /api/v1/tracking` - Get user's tracking list
-   `PATCH /api/v1/tracking/:mediaId` - Update tracking
-   `DELETE /api/v1/tracking/:mediaId` - Remove from tracking
-   `POST /api/v1/tracking/:mediaId/time` - Log time

### Stats

-   `GET /api/v1/stats` - Get user statistics
-   `GET /api/v1/stats/heatmap` - Get activity heatmap
-   `GET /api/v1/stats/genres` - Get top genres

### Recommendations

-   `GET /api/v1/recommendations` - Get personalized recommendations
-   `GET /api/v1/recommendations/cross/:mediaId` - Get cross-media recommendations

### Search

-   `GET /api/v1/search?q=query&type=movie` - Search external APIs
-   `GET /api/v1/search/trending` - Get trending content
-   `GET /api/v1/search/details/:source/:type/:externalId` - Get and save details

## Scripts

```bash
npm run dev          # Development server
npm run build        # Build for production
npm run start        # Start production server
npm run prisma:studio # Open Prisma Studio
npm run lint         # Run ESLint
npm run test         # Run tests
```
