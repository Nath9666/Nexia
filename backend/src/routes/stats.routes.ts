import { Router } from "express";
import { query } from "express-validator";
import { statsController } from "../controllers/stats.controller";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router = Router();

// Validation rules
const heatmapValidation = [
    query("days")
        .optional()
        .isInt({ min: 1, max: 365 })
        .withMessage("Days must be between 1 and 365"),
];

const limitValidation = [
    query("limit")
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage("Limit must be between 1 and 50"),
];

// Routes - all require authentication
router.use(authenticate);

router.get("/", statsController.getUserStats.bind(statsController));

router.get("/time", statsController.getTimeStats.bind(statsController));

router.get(
    "/distribution",
    statsController.getMediaDistribution.bind(statsController)
);

router.get(
    "/heatmap",
    validate(heatmapValidation),
    statsController.getActivityHeatmap.bind(statsController)
);

router.get(
    "/genres",
    validate(limitValidation),
    statsController.getTopGenres.bind(statsController)
);

router.get(
    "/completion",
    statsController.getCompletionRate.bind(statsController)
);

export default router;
