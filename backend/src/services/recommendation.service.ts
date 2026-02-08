import { prisma } from "../config/database";
import { RecommendationDto, RecommendationParams } from "../types";
import { MediaType } from "@prisma/client";

export class RecommendationService {
    /**
     * Get personalized recommendations for a user
     */
    async getRecommendations(
        params: RecommendationParams
    ): Promise<RecommendationDto[]> {
        const { userId, mediaTypes, limit = 20, excludeIds = [] } = params;

        // Step 1: Get user's favorite tags based on their tracking history
        const userTags = await this.getUserPreferredTags(userId);

        if (userTags.length === 0) {
            // No preferences yet, return popular media
            return this.getPopularMedia(mediaTypes, limit, excludeIds);
        }

        // Step 2: Get user's already tracked media IDs
        const trackedMediaIds = await prisma.userMedia.findMany({
            where: { userId },
            select: { mediaId: true },
        });
        const trackedIds = trackedMediaIds.map((t) => t.mediaId);
        const allExcludeIds = [...new Set([...excludeIds, ...trackedIds])];

        // Step 3: Find media with similar tags
        const recommendations = await this.findSimilarMedia(
            userTags,
            mediaTypes,
            limit,
            allExcludeIds
        );

        return recommendations;
    }

    /**
     * Get user's preferred tags based on completed/highly rated media
     */
    async getUserPreferredTags(
        userId: string
    ): Promise<{ tagId: string; name: string; weight: number }[]> {
        const tags = await prisma.$queryRaw<
            { tagId: string; name: string; weight: number }[]
        >`
      SELECT 
        t.id as "tagId",
        t.name,
        SUM(
          CASE 
            WHEN um.status = 'completed' THEN 3
            WHEN um.rating >= 8 THEN 3
            WHEN um.rating >= 6 THEN 2
            WHEN um.is_favorite THEN 3
            ELSE 1
          END
        )::float as weight
      FROM user_media um
      JOIN media m ON um.media_id = m.id
      JOIN media_tags mt ON m.id = mt.media_id
      JOIN tags t ON mt.tag_id = t.id
      WHERE um.user_id = ${userId}
        AND um.status IN ('completed', 'ongoing')
      GROUP BY t.id, t.name
      ORDER BY weight DESC
      LIMIT 20
    `;

        return tags;
    }

    /**
     * Find media similar to user preferences
     */
    async findSimilarMedia(
        userTags: { tagId: string; name: string; weight: number }[],
        mediaTypes?: MediaType[],
        limit: number = 20,
        excludeIds: string[] = []
    ): Promise<RecommendationDto[]> {
        const tagIds = userTags.map((t) => t.tagId);
        const tagWeights = new Map(userTags.map((t) => [t.tagId, t.weight]));

        // Build where clause
        const where: {
            id?: { notIn: string[] };
            type?: { in: MediaType[] };
            mediaTags: { some: { tagId: { in: string[] } } };
        } = {
            mediaTags: {
                some: {
                    tagId: { in: tagIds },
                },
            },
        };

        if (excludeIds.length > 0) {
            where.id = { notIn: excludeIds };
        }

        if (mediaTypes && mediaTypes.length > 0) {
            where.type = { in: mediaTypes };
        }

        // Get media with matching tags
        const media = await prisma.media.findMany({
            where,
            include: {
                mediaTags: {
                    include: {
                        tag: true,
                    },
                },
            },
            take: limit * 2, // Get more than needed for scoring
        });

        // Score and sort media
        const scoredMedia = media.map((m) => {
            const matchedTags = m.mediaTags.filter((mt) =>
                tagIds.includes(mt.tagId)
            );
            const score = matchedTags.reduce(
                (sum, mt) => sum + (tagWeights.get(mt.tagId) || 1),
                0
            );

            const reasons = this.generateReasons(
                matchedTags.map((mt) => mt.tag.name)
            );

            return {
                media: {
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
                },
                score,
                reasons,
                matchedTags: matchedTags.map((mt) => ({
                    id: mt.tag.id,
                    name: mt.tag.name,
                    category: mt.tag.category ?? undefined,
                })),
            };
        });

        // Sort by score and take limit
        return scoredMedia.sort((a, b) => b.score - a.score).slice(0, limit);
    }

    /**
     * Get popular media as fallback
     */
    async getPopularMedia(
        mediaTypes?: MediaType[],
        limit: number = 20,
        excludeIds: string[] = []
    ): Promise<RecommendationDto[]> {
        const where: {
            id?: { notIn: string[] };
            type?: { in: MediaType[] };
        } = {};

        if (excludeIds.length > 0) {
            where.id = { notIn: excludeIds };
        }

        if (mediaTypes && mediaTypes.length > 0) {
            where.type = { in: mediaTypes };
        }

        const media = await prisma.media.findMany({
            where,
            include: {
                mediaTags: {
                    include: {
                        tag: true,
                    },
                },
                _count: {
                    select: { userMedia: true },
                },
            },
            orderBy: {
                userMedia: {
                    _count: "desc",
                },
            },
            take: limit,
        });

        return media.map((m) => ({
            media: {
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
            },
            score: m._count.userMedia,
            reasons: ["Popular among users"],
            matchedTags: [],
        }));
    }

    /**
     * Get cross-media recommendations
     */
    async getCrossMediaRecommendations(
        mediaId: string,
        targetTypes?: MediaType[],
        limit: number = 10
    ): Promise<RecommendationDto[]> {
        // Get the source media's tags
        const sourceMedia = await prisma.media.findUnique({
            where: { id: mediaId },
            include: {
                mediaTags: {
                    include: {
                        tag: true,
                    },
                },
            },
        });

        if (!sourceMedia) {
            return [];
        }

        const tagIds = sourceMedia.mediaTags.map((mt) => mt.tagId);

        // Find media in different types with similar tags
        const where: {
            id: { not: string };
            type?: { in: MediaType[]; not?: MediaType };
            mediaTags: { some: { tagId: { in: string[] } } };
        } = {
            id: { not: mediaId },
            mediaTags: {
                some: {
                    tagId: { in: tagIds },
                },
            },
        };

        if (targetTypes && targetTypes.length > 0) {
            where.type = { in: targetTypes };
        } else {
            // Exclude same type for cross-media
            where.type = { not: sourceMedia.type };
        }

        const recommendations = await prisma.media.findMany({
            where,
            include: {
                mediaTags: {
                    include: {
                        tag: true,
                    },
                },
            },
            take: limit * 2,
        });

        // Score by tag overlap
        const scored = recommendations.map((m) => {
            const matchedTags = m.mediaTags.filter((mt) =>
                tagIds.includes(mt.tagId)
            );
            const score = matchedTags.length;

            return {
                media: {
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
                },
                score,
                reasons: [
                    `Similar to "${sourceMedia.title}"`,
                    ...this.generateReasons(
                        matchedTags.map((mt) => mt.tag.name)
                    ),
                ],
                matchedTags: matchedTags.map((mt) => ({
                    id: mt.tag.id,
                    name: mt.tag.name,
                    category: mt.tag.category ?? undefined,
                })),
            };
        });

        return scored.sort((a, b) => b.score - a.score).slice(0, limit);
    }

    /**
     * Generate human-readable reasons for recommendation
     */
    private generateReasons(tagNames: string[]): string[] {
        if (tagNames.length === 0) return [];

        const reasons: string[] = [];

        if (tagNames.length >= 3) {
            reasons.push(
                `Matches your interests: ${tagNames.slice(0, 3).join(", ")}`
            );
        } else if (tagNames.length > 0) {
            reasons.push(`Features: ${tagNames.join(", ")}`);
        }

        return reasons;
    }
}

export const recommendationService = new RecommendationService();
