import rateLimit from "express-rate-limit";
import { config } from "../config/environment";

export const rateLimiter = rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.maxRequests,
    message: {
        success: false,
        error: {
            code: "RATE_LIMIT_EXCEEDED",
            message: "Too many requests, please try again later.",
        },
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Stricter rate limiter for auth endpoints
export const authRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // 10 requests per window
    message: {
        success: false,
        error: {
            code: "RATE_LIMIT_EXCEEDED",
            message:
                "Too many authentication attempts, please try again later.",
        },
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Rate limiter for external API calls
export const externalApiRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 30, // 30 requests per minute
    message: {
        success: false,
        error: {
            code: "RATE_LIMIT_EXCEEDED",
            message: "Too many API requests, please try again later.",
        },
    },
    standardHeaders: true,
    legacyHeaders: false,
});
