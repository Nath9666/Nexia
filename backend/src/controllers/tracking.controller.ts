import { Request, Response, NextFunction } from "express";
import { trackingService } from "../services/tracking.service";
import {
    sendSuccess,
    sendCreated,
    sendNoContent,
    sendPaginated,
} from "../utils/response";
import { MediaType, TrackingStatus } from "@prisma/client";

export class TrackingController {
    /**
     * Add media to tracking list
     */
    async addToTracking(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const {
                mediaId,
                status,
                timeSpent,
                progress,
                rating,
                notes,
                isFavorite,
            } = req.body;

            const userMedia = await trackingService.addToTracking(userId, {
                mediaId,
                status,
                timeSpent,
                progress,
                rating,
                notes,
                isFavorite,
            });

            sendCreated(res, userMedia, "Media added to tracking list");
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update tracking entry
     */
    async updateTracking(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const { mediaId } = req.params;
            const { status, timeSpent, progress, rating, notes, isFavorite } =
                req.body;

            const userMedia = await trackingService.updateTracking(
                userId,
                mediaId,
                {
                    status,
                    timeSpent,
                    progress,
                    rating,
                    notes,
                    isFavorite,
                }
            );

            sendSuccess(res, userMedia, "Tracking updated successfully");
        } catch (error) {
            next(error);
        }
    }

    /**
     * Remove from tracking
     */
    async removeFromTracking(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const { mediaId } = req.params;

            await trackingService.removeFromTracking(userId, mediaId);

            sendNoContent(res);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get user's tracking list
     */
    async getTracking(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 20;
            const status = req.query.status as TrackingStatus | undefined;
            const type = req.query.type as MediaType | undefined;
            const isFavorite = req.query.favorite === "true" ? true : undefined;

            const result = await trackingService.getUserTracking(
                userId,
                { page, limit },
                { status, type, isFavorite }
            );

            sendPaginated(
                res,
                result.data,
                result.meta.page,
                result.meta.limit,
                result.meta.total
            );
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get single tracking entry
     */
    async getTrackingEntry(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const { mediaId } = req.params;

            const entry = await trackingService.getTrackingEntry(
                userId,
                mediaId
            );

            sendSuccess(res, entry);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Log time spent on media
     */
    async logTime(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user!.id;
            const { mediaId } = req.params;
            const { minutes } = req.body;

            const userMedia = await trackingService.logTime(
                userId,
                mediaId,
                minutes
            );

            sendSuccess(res, userMedia, "Time logged successfully");
        } catch (error) {
            next(error);
        }
    }
}

export const trackingController = new TrackingController();
