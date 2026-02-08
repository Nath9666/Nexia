# Database Schema

## Overview

Nexia uses PostgreSQL with Prisma ORM.

## Entity Relationship Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    User     │     │    Media    │     │     Tag     │
├─────────────┤     ├─────────────┤     ├─────────────┤
│ id          │     │ id          │     │ id          │
│ firebase_uid│     │ external_id │     │ name        │
│ username    │     │ title       │     │ category    │
│ email       │     │ type        │     │ created_at  │
│ avatar_url  │     │ image_url   │     └──────┬──────┘
│ created_at  │     │ description │            │
│ updated_at  │     │ release_date│            │
└──────┬──────┘     │ source_api  │     ┌──────┴──────┐
       │            │ metadata    │     │  MediaTag   │
       │            │ created_at  │     ├─────────────┤
       │            │ updated_at  │◄────┤ media_id    │
       │            └──────┬──────┘     │ tag_id      │
       │                   │            └─────────────┘
       │            ┌──────┴──────┐
       │            │  UserMedia  │
       └───────────►├─────────────┤
                    │ id          │
                    │ user_id     │
                    │ media_id    │
                    │ status      │
                    │ time_spent  │
                    │ progress    │
                    │ rating      │
                    │ notes       │
                    │ is_favorite │
                    │ started_at  │
                    │ finished_at │
                    │ created_at  │
                    │ updated_at  │
                    └─────────────┘
```

## Tables

### users

| Column       | Type      | Description                |
| ------------ | --------- | -------------------------- |
| id           | UUID      | Primary key                |
| firebase_uid | VARCHAR   | Firebase Auth UID (unique) |
| username     | VARCHAR   | Display name (unique)      |
| email        | VARCHAR   | Email address (unique)     |
| avatar_url   | VARCHAR   | Profile image URL          |
| created_at   | TIMESTAMP | Account creation           |
| updated_at   | TIMESTAMP | Last update                |

### media

| Column       | Type      | Description                                    |
| ------------ | --------- | ---------------------------------------------- |
| id           | UUID      | Primary key                                    |
| external_id  | VARCHAR   | External API ID                                |
| title        | VARCHAR   | Media title                                    |
| type         | ENUM      | book, anime, manga, manwha, movie, serie, game |
| image_url    | VARCHAR   | Cover/poster URL                               |
| description  | TEXT      | Synopsis                                       |
| release_date | DATE      | Release/publish date                           |
| source_api   | ENUM      | tmdb, rawg, jikan, google_books, manual        |
| metadata     | JSONB     | Additional API-specific data                   |
| created_at   | TIMESTAMP | Creation timestamp                             |
| updated_at   | TIMESTAMP | Last update                                    |

**Unique constraint:** (external_id, source_api)

### tags

| Column     | Type      | Description                  |
| ---------- | --------- | ---------------------------- |
| id         | UUID      | Primary key                  |
| name       | VARCHAR   | Tag name (unique, lowercase) |
| category   | VARCHAR   | genre, theme, mood, etc.     |
| created_at | TIMESTAMP | Creation timestamp           |

### media_tags

| Column   | Type | Description          |
| -------- | ---- | -------------------- |
| id       | UUID | Primary key          |
| media_id | UUID | Foreign key to media |
| tag_id   | UUID | Foreign key to tags  |

**Unique constraint:** (media_id, tag_id)

### user_media

| Column      | Type      | Description                          |
| ----------- | --------- | ------------------------------------ |
| id          | UUID      | Primary key                          |
| user_id     | UUID      | Foreign key to users                 |
| media_id    | UUID      | Foreign key to media                 |
| status      | ENUM      | planned, ongoing, completed, dropped |
| time_spent  | INTEGER   | Time in minutes                      |
| progress    | FLOAT     | Completion % or episode/chapter      |
| rating      | FLOAT     | User rating (0-10)                   |
| notes       | TEXT      | Personal notes                       |
| is_favorite | BOOLEAN   | Marked as favorite                   |
| started_at  | TIMESTAMP | Start date                           |
| finished_at | TIMESTAMP | Completion date                      |
| created_at  | TIMESTAMP | Added to tracking                    |
| updated_at  | TIMESTAMP | Last update                          |

**Unique constraint:** (user_id, media_id)

## Indexes

-   `users.firebase_uid` - Fast auth lookup
-   `users.username` - Username availability check
-   `media.external_id, source_api` - Prevent duplicates
-   `user_media.user_id, status` - Filter by status
-   `user_media.user_id, media_id` - Unique tracking
-   `tags.name` - Fast tag lookup

## Enums

### MediaType

-   book
-   anime
-   manga
-   manwha
-   movie
-   serie
-   game

### SourceApi

-   tmdb
-   rawg
-   jikan
-   google_books
-   manual

### TrackingStatus

-   planned
-   ongoing
-   completed
-   dropped
