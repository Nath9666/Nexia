import { Router } from "express";
import { body } from "express-validator";
import { authController } from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { authRateLimiter } from "../middlewares/rateLimiter";

const router = Router();

// Validation rules
const registerValidation = [
    body("username")
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be between 3 and 30 characters")
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage(
            "Username can only contain letters, numbers, and underscores"
        ),
    body("email")
        .trim()
        .isEmail()
        .withMessage("Invalid email address")
        .normalizeEmail(),
];

// Routes
router.post(
    "/register",
    authRateLimiter,
    authenticate,
    validate(registerValidation),
    authController.register.bind(authController)
);

router.get(
    "/profile",
    authenticate,
    authController.getProfile.bind(authController)
);

router.get(
    "/check",
    authenticate,
    authController.checkUser.bind(authController)
);

router.get(
    "/username/:username",
    authController.checkUsername.bind(authController)
);

export default router;
