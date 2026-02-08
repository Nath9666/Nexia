import { Router } from "express";
import { body, query } from "express-validator";
import { mediaController } from "../controllers/media.controller";
import { authenticate, optionalAuthenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router = Router();

// Validation rules
const addTagsValidation = [
    body("tagIds")
        .isArray({ min: 1 })
        .withMessage("At least one tag ID is required"),
    body("tagIds.*").isUUID().withMessage("Invalid tag ID format"),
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

// Routes
router.get(
    "/",
    optionalAuthenticate,
    validate(paginationValidation),
    mediaController.getAllMedia.bind(mediaController)
);

router.get("/tags", mediaController.getTags.bind(mediaController));

router.get(
    "/tags/popular",
    mediaController.getPopularTags.bind(mediaController)
);

router.get("/tags/search", mediaController.searchTags.bind(mediaController));

router.get(
    "/:id",
    optionalAuthenticate,
    mediaController.getMediaById.bind(mediaController)
);

router.post(
    "/:id/tags",
    authenticate,
    validate(addTagsValidation),
    mediaController.addTags.bind(mediaController)
);

export default router;
