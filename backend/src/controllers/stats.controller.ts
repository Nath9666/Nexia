import { Request, Response, NextFunction } from "express";
import { statsService } from "../services/stats.service";
import { sendSuccess } from "../utils/response";

export class StatsController {
    /**
     * Get user statistics
     */
    async getUserStats(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const stats = await statsService.getUserStats(userId);

            sendSuccess(res, stats);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get time statistics
     */
    async getTimeStats(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const timeStats = await statsService.getTimeStats(userId);

            sendSuccess(res, timeStats);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get media type distribution
     */
    async getMediaDistribution(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const distribution = await statsService.getMediaTypeDistribution(
                userId
            );

            sendSuccess(res, distribution);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get activity heatmap
     */
    async getActivityHeatmap(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const days = parseInt(req.query.days as string) || 365;

            const heatmap = await statsService.getActivityHeatmap(userId, days);

            sendSuccess(res, heatmap);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get top genres
     */
    async getTopGenres(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const limit = parseInt(req.query.limit as string) || 10;

            const genres = await statsService.getTopGenres(userId, limit);

            sendSuccess(res, genres);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get completion rate by media type
     */
    async getCompletionRate(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const rates = await statsService.getCompletionRate(userId);

            sendSuccess(res, rates);
        } catch (error) {
            next(error);
        }
    }
}

export const statsController = new StatsController();
