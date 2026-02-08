import { prisma } from "../config/database";
import {
    CreateMediaDto,
    MediaDto,
    PaginatedResponse,
    PaginationParams,
} from "../types";
import { NotFoundError } from "../utils/errors";
import { Media, MediaType, SourceApi } from "@prisma/client";

export class MediaService {
    /**
     * Create or update media from external API
     */
    async upsertMedia(data: CreateMediaDto): Promise<Media> {
        return prisma.media.upsert({
            where: {
                externalId_sourceApi: {
                    externalId: data.externalId,
                    sourceApi: data.sourceApi,
                },
            },
            update: {
                title: data.title,
                imageUrl: data.imageUrl,
                description: data.description,
                releaseDate: data.releaseDate,
                metadata: data.metadata as object,
            },
            create: {
                externalId: data.externalId,
                title: data.title,
                type: data.type,
                imageUrl: data.imageUrl,
                description: data.description,
                releaseDate: data.releaseDate,
                sourceApi: data.sourceApi,
                metadata: data.metadata as object,
            },
        });
    }

    /**
     * Get media by ID
     */
    async getMediaById(
        id: string
    ): Promise<
        Media & {
            tags: {
                tag: { id: string; name: string; category: string | null };
            }[];
        }
    > {
        const media = await prisma.media.findUnique({
            where: { id },
            include: {
                mediaTags: {
                    include: {
                        tag: true,
                    },
                },
            },
        });

        if (!media) {
            throw new NotFoundError("Media not found");
        }

        return {
            ...media,
            tags: media.mediaTags,
        };
    }

    /**
     * Get media by external ID and source
     */
    async getMediaByExternalId(
        externalId: string,
        sourceApi: SourceApi
    ): Promise<Media | null> {
        return prisma.media.findUnique({
            where: {
                externalId_sourceApi: {
                    externalId,
                    sourceApi,
                },
            },
        });
    }

    /**
     * Get all media with pagination
     */
    async getAllMedia(
        params: PaginationParams,
        filters?: { type?: MediaType; search?: string }
    ): Promise<PaginatedResponse<MediaDto>> {
        const { page, limit } = params;
        const skip = (page - 1) * limit;

        const where: {
            type?: MediaType;
            title?: { contains: string; mode: "insensitive" };
        } = {};

        if (filters?.type) {
            where.type = filters.type;
        }

        if (filters?.search) {
            where.title = {
                contains: filters.search,
                mode: "insensitive",
            };
        }

        const [media, total] = await Promise.all([
            prisma.media.findMany({
                where,
                skip,
                take: limit,
                include: {
                    mediaTags: {
                        include: {
                            tag: true,
                        },
                    },
                },
                orderBy: { createdAt: "desc" },
            }),
            prisma.media.count({ where }),
        ]);

        return {
            data: media.map((m) => ({
                id: m.id,
                externalId: m.externalId,
                title: m.title,
                type: m.type,
                imageUrl: m.imageUrl ?? undefined,
                description: m.description ?? undefined,
                releaseDate: m.releaseDate ?? undefined,
                sourceApi: m.sourceApi,
                tags: m.mediaTags.map((mt) => ({
                    id: mt.tag.id,
                    name: mt.tag.name,
                    category: mt.tag.category ?? undefined,
                })),
            })),
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    /**
     * Add tags to media
     */
    async addTagsToMedia(mediaId: string, tagIds: string[]): Promise<void> {
        const media = await prisma.media.findUnique({ where: { id: mediaId } });

        if (!media) {
            throw new NotFoundError("Media not found");
        }

        await prisma.mediaTag.createMany({
            data: tagIds.map((tagId) => ({
                mediaId,
                tagId,
            })),
            skipDuplicates: true,
        });
    }

    /**
     * Remove tags from media
     */
    async removeTagsFromMedia(
        mediaId: string,
        tagIds: string[]
    ): Promise<void> {
        await prisma.mediaTag.deleteMany({
            where: {
                mediaId,
                tagId: { in: tagIds },
            },
        });
    }

    /**
     * Get media by tags
     */
    async getMediaByTags(
        tagIds: string[],
        limit: number = 20
    ): Promise<Media[]> {
        return prisma.media.findMany({
            where: {
                mediaTags: {
                    some: {
                        tagId: { in: tagIds },
                    },
                },
            },
            take: limit,
            orderBy: { createdAt: "desc" },
        });
    }
}

export const mediaService = new MediaService();
