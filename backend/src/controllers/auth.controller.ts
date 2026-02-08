import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user.service";
import { sendSuccess, sendCreated } from "../utils/response";

export class AuthController {
    /**
     * Register a new user
     */
    async register(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { username, email } = req.body;
            const firebaseUid = req.firebaseUid!;

            const user = await userService.createUser({
                firebaseUid,
                username,
                email,
            });

            sendCreated(
                res,
                {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    avatarUrl: user.avatarUrl,
                    createdAt: user.createdAt,
                },
                "User registered successfully"
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get current user profile
     */
    async getProfile(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const user = req.user!;

            sendSuccess(res, {
                id: user.id,
                username: user.username,
                email: user.email,
                avatarUrl: user.avatarUrl,
                createdAt: user.createdAt,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Check if user exists by Firebase UID
     */
    async checkUser(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const firebaseUid = req.firebaseUid!;
            const user = await userService.getUserByFirebaseUid(firebaseUid);

            sendSuccess(res, {
                exists: !!user,
                user: user
                    ? {
                          id: user.id,
                          username: user.username,
                          email: user.email,
                          avatarUrl: user.avatarUrl,
                      }
                    : null,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Check username availability
     */
    async checkUsername(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { username } = req.params;
            const available = await userService.isUsernameAvailable(username);

            sendSuccess(res, { available });
        } catch (error) {
            next(error);
        }
    }
}

export const authController = new AuthController();
