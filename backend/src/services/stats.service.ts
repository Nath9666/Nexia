import { prisma } from "../config/database";
import {
    UserStats,
    MediaTypeDistribution,
    ActivityHeatmap,
    TimeStats,
} from "../types";
import { MediaType, TrackingStatus } from "@prisma/client";

export class StatsService {
    /**
     * Get comprehensive user statistics
     */
    async getUserStats(userId: string): Promise<UserStats> {
        const [
            totalMedia,
            statusCounts,
            totalTimeSpent,
            mediaDistribution,
            averageRating,
            favorites,
        ] = await Promise.all([
            // Total tracked media
            prisma.userMedia.count({ where: { userId } }),

            // Status counts
            prisma.userMedia.groupBy({
                by: ["status"],
                where: { userId },
                _count: { status: true },
            }),

            // Total time spent
            prisma.userMedia.aggregate({
                where: { userId },
                _sum: { timeSpent: true },
            }),

            // Media type distribution
            this.getMediaTypeDistribution(userId),

            // Average rating
            prisma.userMedia.aggregate({
                where: { userId, rating: { not: null } },
                _avg: { rating: true },
            }),

            // Favorites count
            prisma.userMedia.count({ where: { userId, isFavorite: true } }),
        ]);

        // Process status counts
        const statusMap: Record<TrackingStatus, number> = {
            planned: 0,
            ongoing: 0,
            completed: 0,
            dropped: 0,
        };

        statusCounts.forEach((item) => {
            statusMap[item.status] = item._count.status;
        });

        // Get time stats
        const timeStats = await this.getTimeStats(userId);

        return {
            totalMedia,
            completed: statusMap.completed,
            ongoing: statusMap.ongoing,
            planned: statusMap.planned,
            dropped: statusMap.dropped,
            totalTimeSpent: totalTimeSpent._sum.timeSpent || 0,
            timeStats,
            mediaDistribution,
            averageRating: averageRating._avg.rating || 0,
            favorites,
        };
    }

    /**
     * Get time statistics (daily, weekly, monthly)
     */
    async getTimeStats(userId: string): Promise<TimeStats> {
        const now = new Date();
        const startOfDay = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );
        const startOfWeek = new Date(startOfDay);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const [daily, weekly, monthly, allTime] = await Promise.all([
            prisma.userMedia.aggregate({
                where: {
                    userId,
                    updatedAt: { gte: startOfDay },
                },
                _sum: { timeSpent: true },
            }),
            prisma.userMedia.aggregate({
                where: {
                    userId,
                    updatedAt: { gte: startOfWeek },
                },
                _sum: { timeSpent: true },
            }),
            prisma.userMedia.aggregate({
                where: {
                    userId,
                    updatedAt: { gte: startOfMonth },
                },
                _sum: { timeSpent: true },
            }),
            prisma.userMedia.aggregate({
                where: { userId },
                _sum: { timeSpent: true },
            }),
        ]);

        return {
            daily: daily._sum.timeSpent || 0,
            weekly: weekly._sum.timeSpent || 0,
            monthly: monthly._sum.timeSpent || 0,
            allTime: allTime._sum.timeSpent || 0,
        };
    }

    /**
     * Get media type distribution
     */
    async getMediaTypeDistribution(
        userId: string
    ): Promise<MediaTypeDistribution[]> {
        const distribution = await prisma.$queryRaw<
            { type: MediaType; count: bigint; timeSpent: bigint }[]
        >`
      SELECT 
        m.type,
        COUNT(um.id)::bigint as count,
        COALESCE(SUM(um.time_spent), 0)::bigint as "timeSpent"
      FROM user_media um
      JOIN media m ON um.media_id = m.id
      WHERE um.user_id = ${userId}
      GROUP BY m.type
    `;

        const total = distribution.reduce(
            (sum, item) => sum + Number(item.count),
            0
        );

        return distribution.map((item) => ({
            type: item.type,
            count: Number(item.count),
            timeSpent: Number(item.timeSpent),
            percentage: total > 0 ? (Number(item.count) / total) * 100 : 0,
        }));
    }

    /**
     * Get activity heatmap data
     */
    async getActivityHeatmap(
        userId: string,
        days: number = 365
    ): Promise<ActivityHeatmap[]> {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const activity = await prisma.$queryRaw<
            { date: string; count: bigint; timeSpent: bigint }[]
        >`
      SELECT 
        DATE(updated_at) as date,
        COUNT(*)::bigint as count,
        COALESCE(SUM(time_spent), 0)::bigint as "timeSpent"
      FROM user_media
      WHERE user_id = ${userId}
        AND updated_at >= ${startDate}
      GROUP BY DATE(updated_at)
      ORDER BY date ASC
    `;

        return activity.map((item) => ({
            date: item.date,
            count: Number(item.count),
            timeSpent: Number(item.timeSpent),
        }));
    }

    /**
     * Get top genres for user
     */
    async getTopGenres(
        userId: string,
        limit: number = 10
    ): Promise<{ tag: string; count: number }[]> {
        const genres = await prisma.$queryRaw<
            { name: string; count: bigint }[]
        >`
      SELECT 
        t.name,
        COUNT(*)::bigint as count
      FROM user_media um
      JOIN media m ON um.media_id = m.id
      JOIN media_tags mt ON m.id = mt.media_id
      JOIN tags t ON mt.tag_id = t.id
      WHERE um.user_id = ${userId}
        AND (t.category = 'genre' OR t.category IS NULL)
      GROUP BY t.name
      ORDER BY count DESC
      LIMIT ${limit}
    `;

        return genres.map((g) => ({
            tag: g.name,
            count: Number(g.count),
        }));
    }

    /**
     * Get completion rate by media type
     */
    async getCompletionRate(
        userId: string
    ): Promise<{ type: MediaType; rate: number }[]> {
        const rates = await prisma.$queryRaw<
            { type: MediaType; total: bigint; completed: bigint }[]
        >`
      SELECT 
        m.type,
        COUNT(*)::bigint as total,
        COUNT(CASE WHEN um.status = 'completed' THEN 1 END)::bigint as completed
      FROM user_media um
      JOIN media m ON um.media_id = m.id
      WHERE um.user_id = ${userId}
      GROUP BY m.type
    `;

        return rates.map((item) => ({
            type: item.type,
            rate:
                Number(item.total) > 0
                    ? (Number(item.completed) / Number(item.total)) * 100
                    : 0,
        }));
    }
}

export const statsService = new StatsService();
