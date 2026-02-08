import { Request, Response, NextFunction } from "express";
import { recommendationService } from "../services/recommendation.service";
import { sendSuccess } from "../utils/response";
import { MediaType } from "@prisma/client";

export class RecommendationController {
    /**
     * Get personalized recommendations
     */
    async getRecommendations(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const limit = parseInt(req.query.limit as string) || 20;
            const mediaTypes = req.query.types
                ? ((req.query.types as string).split(",") as MediaType[])
                : undefined;
            const excludeIds = req.query.exclude
                ? (req.query.exclude as string).split(",")
                : undefined;

            const recommendations =
                await recommendationService.getRecommendations({
                    userId,
                    mediaTypes,
                    limit,
                    excludeIds,
                });

            sendSuccess(res, recommendations);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get cross-media recommendations based on a specific media
     */
    async getCrossMediaRecommendations(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { mediaId } = req.params;
            const limit = parseInt(req.query.limit as string) || 10;
            const targetTypes = req.query.types
                ? ((req.query.types as string).split(",") as MediaType[])
                : undefined;

            const recommendations =
                await recommendationService.getCrossMediaRecommendations(
                    mediaId,
                    targetTypes,
                    limit
                );

            sendSuccess(res, recommendations);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get user's preferred tags (for debugging/transparency)
     */
    async getUserPreferences(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const tags = await recommendationService.getUserPreferredTags(
                userId
            );

            sendSuccess(res, tags);
        } catch (error) {
            next(error);
        }
    }
}

export const recommendationController = new RecommendationController();
