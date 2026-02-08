import { Router } from "express";
import { query, param } from "express-validator";
import { searchController } from "../controllers/search.controller";
import { optionalAuthenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { externalApiRateLimiter } from "../middlewares/rateLimiter";

const router = Router();

// Validation rules
const searchValidation = [
    query("q")
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage("Query must be between 1 and 200 characters"),
    query("type")
        .optional()
        .isIn(["book", "anime", "manga", "manwha", "movie", "serie", "game"])
        .withMessage("Invalid media type"),
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive integer"),
];

const detailsValidation = [
    param("externalId")
        .trim()
        .notEmpty()
        .withMessage("External ID is required"),
    param("type")
        .isIn(["book", "anime", "manga", "manwha", "movie", "serie", "game"])
        .withMessage("Invalid media type"),
    param("source")
        .isIn(["tmdb", "rawg", "jikan", "google_books"])
        .withMessage("Invalid source"),
];

const trendingValidation = [
    query("type")
        .optional()
        .isIn(["book", "anime", "manga", "movie", "serie", "game"])
        .withMessage("Invalid media type"),
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive integer"),
];

// Routes
router.get(
    "/",
    externalApiRateLimiter,
    optionalAuthenticate,
    validate(searchValidation),
    searchController.search.bind(searchController)
);

router.get(
    "/trending",
    externalApiRateLimiter,
    optionalAuthenticate,
    validate(trendingValidation),
    searchController.getTrending.bind(searchController)
);

router.get(
    "/details/:source/:type/:externalId",
    externalApiRateLimiter,
    optionalAuthenticate,
    validate(detailsValidation),
    searchController.getDetails.bind(searchController)
);

export default router;
