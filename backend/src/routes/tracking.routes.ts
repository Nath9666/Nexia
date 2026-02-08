import { Router } from "express";
import { body, query, param } from "express-validator";
import { trackingController } from "../controllers/tracking.controller";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router = Router();

// Validation rules
const addTrackingValidation = [
    body("mediaId").isUUID().withMessage("Invalid media ID"),
    body("status")
        .optional()
        .isIn(["planned", "ongoing", "completed", "dropped"])
        .withMessage("Invalid status"),
    body("timeSpent")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Time spent must be a non-negative integer"),
    body("progress")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Progress must be a non-negative number"),
    body("rating")
        .optional()
        .isFloat({ min: 0, max: 10 })
        .withMessage("Rating must be between 0 and 10"),
    body("notes")
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage("Notes must be less than 5000 characters"),
    body("isFavorite")
        .optional()
        .isBoolean()
        .withMessage("isFavorite must be a boolean"),
];

const updateTrackingValidation = [
    param("mediaId").isUUID().withMessage("Invalid media ID"),
    body("status")
        .optional()
        .isIn(["planned", "ongoing", "completed", "dropped"])
        .withMessage("Invalid status"),
    body("timeSpent")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Time spent must be a non-negative integer"),
    body("progress")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Progress must be a non-negative number"),
    body("rating")
        .optional()
        .isFloat({ min: 0, max: 10 })
        .withMessage("Rating must be between 0 and 10"),
    body("notes")
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage("Notes must be less than 5000 characters"),
    body("isFavorite")
        .optional()
        .isBoolean()
        .withMessage("isFavorite must be a boolean"),
];

const logTimeValidation = [
    param("mediaId").isUUID().withMessage("Invalid media ID"),
    body("minutes")
        .isInt({ min: 1 })
        .withMessage("Minutes must be a positive integer"),
];

const paginationValidation = [
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive integer"),
    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Limit must be between 1 and 100"),
];

// Routes - all require authentication
router.use(authenticate);

router.post(
    "/",
    validate(addTrackingValidation),
    trackingController.addToTracking.bind(trackingController)
);

router.get(
    "/",
    validate(paginationValidation),
    trackingController.getTracking.bind(trackingController)
);

router.get(
    "/:mediaId",
    trackingController.getTrackingEntry.bind(trackingController)
);

router.patch(
    "/:mediaId",
    validate(updateTrackingValidation),
    trackingController.updateTracking.bind(trackingController)
);

router.delete(
    "/:mediaId",
    trackingController.removeFromTracking.bind(trackingController)
);

router.post(
    "/:mediaId/time",
    validate(logTimeValidation),
    trackingController.logTime.bind(trackingController)
);

export default router;
