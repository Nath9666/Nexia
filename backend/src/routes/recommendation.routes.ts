import { Router } from "express";
import { query, param } from "express-validator";
import { recommendationController } from "../controllers/recommendation.controller";
import { authenticate, optionalAuthenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router = Router();

// Validation rules
const recommendationsValidation = [
    query("limit")
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage("Limit must be between 1 and 50"),
    query("types")
        .optional()
        .matches(
            /^(book|anime|manga|manwha|movie|serie|game)(,(book|anime|manga|manwha|movie|serie|game))*$/
        )
        .withMessage("Invalid media types"),
];

const crossMediaValidation = [
    param("mediaId").isUUID().withMessage("Invalid media ID"),
    query("limit")
        .optional()
        .isInt({ min: 1, max: 20 })
        .withMessage("Limit must be between 1 and 20"),
    query("types")
        .optional()
        .matches(
            /^(book|anime|manga|manwha|movie|serie|game)(,(book|anime|manga|manwha|movie|serie|game))*$/
        )
        .withMessage("Invalid media types"),
];

// Routes
router.get(
    "/",
    authenticate,
    validate(recommendationsValidation),
    recommendationController.getRecommendations.bind(recommendationController)
);

router.get(
    "/preferences",
    authenticate,
    recommendationController.getUserPreferences.bind(recommendationController)
);

router.get(
    "/cross/:mediaId",
    optionalAuthenticate,
    validate(crossMediaValidation),
    recommendationController.getCrossMediaRecommendations.bind(
        recommendationController
    )
);

export default router;
