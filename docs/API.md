# Nexia API Documentation

## Base URL

```
Production: https://api.nexia.app/api/v1
Development: http://localhost:3000/api/v1
```

## Authentication

All protected endpoints require a Firebase ID token in the Authorization header:

```
Authorization: Bearer <firebase_id_token>
```

---

## Endpoints

### Auth

#### POST /auth/register

Create a new user account.

**Request:**

```json
{
    "username": "string (3-30 chars)",
    "email": "string (valid email)"
}
```

**Response:**

```json
{
    "success": true,
    "data": {
        "id": "uuid",
        "username": "string",
        "email": "string",
        "createdAt": "datetime"
    },
    "message": "User registered successfully"
}
```

#### GET /auth/profile

Get current user profile.

**Response:**

```json
{
    "success": true,
    "data": {
        "id": "uuid",
        "username": "string",
        "email": "string",
        "avatarUrl": "string | null",
        "createdAt": "datetime"
    }
}
```

---

### Search

#### GET /search

Search across all external APIs.

**Query Parameters:**

-   `q` (required): Search query
-   `type` (optional): Filter by media type (book, anime, manga, movie, serie, game)
-   `page` (optional): Page number (default: 1)

**Response:**

```json
{
    "success": true,
    "data": [
        {
            "id": "string",
            "externalId": "string",
            "title": "string",
            "type": "movie | serie | anime | manga | book | game",
            "imageUrl": "string | null",
            "description": "string | null",
            "releaseDate": "string | null",
            "sourceApi": "tmdb | rawg | jikan | google_books"
        }
    ]
}
```

#### GET /search/details/:source/:type/:externalId

Get details from external API and save to database.

**Response:**

```json
{
    "success": true,
    "data": {
        "id": "uuid (internal)",
        "title": "string",
        "tags": ["string"]
    }
}
```

---

### Tracking

#### POST /tracking

Add media to tracking list.

**Request:**

```json
{
    "mediaId": "uuid",
    "status": "planned | ongoing | completed | dropped",
    "rating": "number (0-10, optional)",
    "notes": "string (optional)"
}
```

#### GET /tracking

Get user's tracking list.

**Query Parameters:**

-   `page` (optional): Page number
-   `limit` (optional): Items per page (1-100)
-   `status` (optional): Filter by status
-   `type` (optional): Filter by media type
-   `favorite` (optional): Filter favorites (true/false)

**Response:**

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

#### PATCH /tracking/:mediaId

Update tracking entry.

#### DELETE /tracking/:mediaId

Remove from tracking.

#### POST /tracking/:mediaId/time

Log time spent.

**Request:**

```json
{
    "minutes": 60
}
```

---

### Stats

#### GET /stats

Get comprehensive user statistics.

**Response:**

```json
{
  "success": true,
  "data": {
    "totalMedia": 50,
    "completed": 30,
    "ongoing": 15,
    "planned": 5,
    "dropped": 0,
    "totalTimeSpent": 5000,
    "timeStats": {
      "daily": 120,
      "weekly": 840,
      "monthly": 3600,
      "allTime": 5000
    },
    "mediaDistribution": [...],
    "averageRating": 7.5,
    "favorites": 10
  }
}
```

#### GET /stats/heatmap

Get activity heatmap data.

**Query Parameters:**

-   `days` (optional): Number of days (1-365, default: 365)

---

### Recommendations

#### GET /recommendations

Get personalized recommendations.

**Query Parameters:**

-   `limit` (optional): Max results (1-50)
-   `types` (optional): Comma-separated media types

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "media": {...},
      "score": 15.5,
      "reasons": ["Matches your interests: action, adventure"],
      "matchedTags": [...]
    }
  ]
}
```

#### GET /recommendations/cross/:mediaId

Get cross-media recommendations based on specific media.

---

## Error Responses

```json
{
    "success": false,
    "error": {
        "code": "ERROR_CODE",
        "message": "Human readable message"
    }
}
```

### Error Codes

-   `BAD_REQUEST` (400)
-   `UNAUTHORIZED` (401)
-   `FORBIDDEN` (403)
-   `NOT_FOUND` (404)
-   `CONFLICT` (409)
-   `VALIDATION_ERROR` (422)
-   `RATE_LIMIT_EXCEEDED` (429)
-   `INTERNAL_ERROR` (500)
-   `EXTERNAL_API_ERROR` (502)
