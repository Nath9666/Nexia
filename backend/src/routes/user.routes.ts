import { Router } from "express";
import { body } from "express-validator";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";

const router = Router();

// Validation rules
const updateProfileValidation = [
    body("username")
        .optional()
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be between 3 and 30 characters")
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage(
            "Username can only contain letters, numbers, and underscores"
        ),
    body("avatarUrl")
        .optional()
        .trim()
        .isURL()
        .withMessage("Invalid avatar URL"),
];

// Routes
router.get(
    "/me",
    authenticate,
    userController.updateProfile.bind(userController)
);

router.patch(
    "/me",
    authenticate,
    validate(updateProfileValidation),
    userController.updateProfile.bind(userController)
);

router.delete(
    "/me",
    authenticate,
    userController.deleteAccount.bind(userController)
);

router.get("/:id", userController.getUserById.bind(userController));

export default router;
