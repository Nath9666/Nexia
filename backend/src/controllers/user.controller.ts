import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user.service";
import { sendSuccess, sendNoContent } from "../utils/response";

export class UserController {
    /**
     * Get user by ID
     */
    async getUserById(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { id } = req.params;
            const user = await userService.getUserById(id);

            sendSuccess(res, {
                id: user.id,
                username: user.username,
                avatarUrl: user.avatarUrl,
                createdAt: user.createdAt,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update current user
     */
    async updateProfile(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const { username, avatarUrl } = req.body;

            const user = await userService.updateUser(userId, {
                username,
                avatarUrl,
            });

            sendSuccess(
                res,
                {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    avatarUrl: user.avatarUrl,
                },
                "Profile updated successfully"
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * Delete current user account
     */
    async deleteAccount(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            await userService.deleteUser(userId);

            sendNoContent(res);
        } catch (error) {
            next(error);
        }
    }
}

export const userController = new UserController();
