import { Request, Response, NextFunction } from "express";
import { mediaService } from "../services/media.service";
import { tagService } from "../services/tag.service";
import { sendSuccess, sendPaginated } from "../utils/response";
import { MediaType } from "@prisma/client";

export class MediaController {
    /**
     * Get media by ID
     */
    async getMediaById(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { id } = req.params;
            const media = await mediaService.getMediaById(id);

            sendSuccess(res, {
                ...media,
                tags: media.tags.map((mt) => mt.tag),
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get all media with pagination and filters
     */
    async getAllMedia(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 20;
            const type = req.query.type as MediaType | undefined;
            const search = req.query.search as string | undefined;

            const result = await mediaService.getAllMedia(
                { page, limit },
                { type, search }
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
     * Add tags to media
     */
    async addTags(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { id } = req.params;
            const { tagIds } = req.body;

            await mediaService.addTagsToMedia(id, tagIds);

            sendSuccess(res, null, "Tags added successfully");
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get all tags
     */
    async getTags(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const category = req.query.category as string | undefined;
            const tags = await tagService.getAllTags(category);

            sendSuccess(res, tags);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get popular tags
     */
    async getPopularTags(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const limit = parseInt(req.query.limit as string) || 20;
            const tags = await tagService.getPopularTags(limit);

            sendSuccess(res, tags);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Search tags
     */
    async searchTags(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const query = req.query.q as string;
            const limit = parseInt(req.query.limit as string) || 20;

            const tags = await tagService.searchTags(query, limit);

            sendSuccess(res, tags);
        } catch (error) {
            next(error);
        }
    }
}

export const mediaController = new MediaController();
