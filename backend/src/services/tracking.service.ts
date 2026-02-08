import { prisma } from "../config/database";
import {
    CreateUserMediaDto,
    UpdateUserMediaDto,
    UserMediaDto,
    PaginatedResponse,
    PaginationParams,
} from "../types";
import { NotFoundError, ConflictError } from "../utils/errors";
import { TrackingStatus, MediaType } from "@prisma/client";

export class TrackingService {
    /**
     * Add media to user's tracking list
     */
    async addToTracking(
        userId: string,
        data: CreateUserMediaDto
    ): Promise<UserMediaDto> {
        // Check if already tracking
        const existing = await prisma.userMedia.findUnique({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId: data.mediaId,
                },
            },
        });

        if (existing) {
            throw new ConflictError("Media already in tracking list");
        }

        const userMedia = await prisma.userMedia.create({
            data: {
                userId,
                mediaId: data.mediaId,
                status: data.status || "planned",
                timeSpent: data.timeSpent || 0,
                progress: data.progress || 0,
                rating: data.rating,
                notes: data.notes,
                isFavorite: data.isFavorite || false,
                startedAt: data.status === "ongoing" ? new Date() : null,
            },
            include: {
                media: {
                    include: {
                        mediaTags: {
                            include: {
                                tag: true,
                            },
                        },
                    },
                },
            },
        });

        return this.mapToDto(userMedia);
    }

    /**
     * Update tracking entry
     */
    async updateTracking(
        userId: string,
        mediaId: string,
        data: UpdateUserMediaDto
    ): Promise<UserMediaDto> {
        const existing = await prisma.userMedia.findUnique({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId,
                },
            },
        });

        if (!existing) {
            throw new NotFoundError("Tracking entry not found");
        }

        // Auto-set dates based on status changes
        const updateData: UpdateUserMediaDto & {
            startedAt?: Date | null;
            finishedAt?: Date | null;
        } = { ...data };

        if (data.status === "ongoing" && existing.status === "planned") {
            updateData.startedAt = new Date();
        }

        if (data.status === "completed" && existing.status !== "completed") {
            updateData.finishedAt = new Date();
        }

        const userMedia = await prisma.userMedia.update({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId,
                },
            },
            data: updateData,
            include: {
                media: {
                    include: {
                        mediaTags: {
                            include: {
                                tag: true,
                            },
                        },
                    },
                },
            },
        });

        return this.mapToDto(userMedia);
    }

    /**
     * Remove media from tracking
     */
    async removeFromTracking(userId: string, mediaId: string): Promise<void> {
        await prisma.userMedia.delete({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId,
                },
            },
        });
    }

    /**
     * Get user's tracking list with filters
     */
    async getUserTracking(
        userId: string,
        params: PaginationParams,
        filters?: {
            status?: TrackingStatus;
            type?: MediaType;
            isFavorite?: boolean;
        }
    ): Promise<PaginatedResponse<UserMediaDto>> {
        const { page, limit } = params;
        const skip = (page - 1) * limit;

        const where: {
            userId: string;
            status?: TrackingStatus;
            isFavorite?: boolean;
            media?: { type: MediaType };
        } = { userId };

        if (filters?.status) {
            where.status = filters.status;
        }

        if (filters?.type) {
            where.media = { type: filters.type };
        }

        if (filters?.isFavorite !== undefined) {
            where.isFavorite = filters.isFavorite;
        }

        const [userMedia, total] = await Promise.all([
            prisma.userMedia.findMany({
                where,
                skip,
                take: limit,
                include: {
                    media: {
                        include: {
                            mediaTags: {
                                include: {
                                    tag: true,
                                },
                            },
                        },
                    },
                },
                orderBy: { updatedAt: "desc" },
            }),
            prisma.userMedia.count({ where }),
        ]);

        return {
            data: userMedia.map(this.mapToDto),
            meta: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    /**
     * Get single tracking entry
     */
    async getTrackingEntry(
        userId: string,
        mediaId: string
    ): Promise<UserMediaDto | null> {
        const userMedia = await prisma.userMedia.findUnique({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId,
                },
            },
            include: {
                media: {
                    include: {
                        mediaTags: {
                            include: {
                                tag: true,
                            },
                        },
                    },
                },
            },
        });

        return userMedia ? this.mapToDto(userMedia) : null;
    }

    /**
     * Log time spent
     */
    async logTime(
        userId: string,
        mediaId: string,
        minutes: number
    ): Promise<UserMediaDto> {
        const userMedia = await prisma.userMedia.update({
            where: {
                userId_mediaId: {
                    userId,
                    mediaId,
                },
            },
            data: {
                timeSpent: { increment: minutes },
            },
            include: {
                media: {
                    include: {
                        mediaTags: {
                            include: {
                                tag: true,
                            },
                        },
                    },
                },
            },
        });

        return this.mapToDto(userMedia);
    }

    /**
     * Map database entity to DTO
     */
    private mapToDto(userMedia: {
        id: string;
        userId: string;
        mediaId: string;
        status: TrackingStatus;
        timeSpent: number;
        progress: number;
        rating: number | null;
        notes: string | null;
        isFavorite: boolean;
        startedAt: Date | null;
        finishedAt: Date | null;
        media: {
            id: string;
            externalId: string;
            title: string;
            type: MediaType;
            imageUrl: string | null;
            description: string | null;
            releaseDate: Date | null;
            sourceApi: string;
            mediaTags: {
                tag: {
                    id: string;
                    name: string;
                    category: string | null;
                };
            }[];
        };
    }): UserMediaDto {
        return {
            id: userMedia.id,
            userId: userMedia.userId,
            mediaId: userMedia.mediaId,
            status: userMedia.status,
            timeSpent: userMedia.timeSpent,
            progress: userMedia.progress,
            rating: userMedia.rating ?? undefined,
            notes: userMedia.notes ?? undefined,
            isFavorite: userMedia.isFavorite,
            startedAt: userMedia.startedAt ?? undefined,
            finishedAt: userMedia.finishedAt ?? undefined,
            media: {
                id: userMedia.media.id,
                externalId: userMedia.media.externalId,
                title: userMedia.media.title,
                type: userMedia.media.type,
                imageUrl: userMedia.media.imageUrl ?? undefined,
                description: userMedia.media.description ?? undefined,
                releaseDate: userMedia.media.releaseDate ?? undefined,
                sourceApi: userMedia.media.sourceApi as
                    | "tmdb"
                    | "rawg"
                    | "jikan"
                    | "google_books"
                    | "manual",
                tags: userMedia.media.mediaTags.map((mt) => ({
                    id: mt.tag.id,
                    name: mt.tag.name,
                    category: mt.tag.category ?? undefined,
                })),
            },
        };
    }
}

export const trackingService = new TrackingService();
