import dotenv from "dotenv";

dotenv.config();

interface Config {
    nodeEnv: string;
    port: number;
    databaseUrl: string;
    corsOrigins: string[];

    // Firebase
    firebase: {
        projectId: string;
        clientEmail: string;
        privateKey: string;
    };

    // External APIs
    tmdb: {
        apiKey: string;
        baseUrl: string;
    };
    rawg: {
        apiKey: string;
        baseUrl: string;
    };
    jikan: {
        baseUrl: string;
    };
    googleBooks: {
        apiKey: string;
        baseUrl: string;
    };

    // Rate Limiting
    rateLimit: {
        windowMs: number;
        maxRequests: number;
    };

    // JWT
    jwt: {
        secret: string;
        expiresIn: string;
    };

    // Logging
    logLevel: string;
}

export const config: Config = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: parseInt(process.env.PORT || "3000", 10),
    databaseUrl: process.env.DATABASE_URL || "",
    corsOrigins: process.env.CORS_ORIGINS?.split(",") || [
        "http://localhost:3000",
        "http://localhost:8081",
    ],

    firebase: {
        projectId: process.env.FIREBASE_PROJECT_ID || "",
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL || "",
        privateKey:
            process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n") || "",
    },

    tmdb: {
        apiKey: process.env.TMDB_API_KEY || "",
        baseUrl: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3",
    },

    rawg: {
        apiKey: process.env.RAWG_API_KEY || "",
        baseUrl: process.env.RAWG_BASE_URL || "https://api.rawg.io/api",
    },

    jikan: {
        baseUrl: process.env.JIKAN_BASE_URL || "https://api.jikan.moe/v4",
    },

    googleBooks: {
        apiKey: process.env.GOOGLE_BOOKS_API_KEY || "",
        baseUrl:
            process.env.GOOGLE_BOOKS_BASE_URL ||
            "https://www.googleapis.com/books/v1",
    },

    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000", 10),
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100", 10),
    },

    jwt: {
        secret: process.env.JWT_SECRET || "default-secret-change-me",
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    },

    logLevel: process.env.LOG_LEVEL || "debug",
};
