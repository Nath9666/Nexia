import { prisma } from "../config/database";
import { CreateTagDto, TagDto } from "../types";
import { ConflictError, NotFoundError } from "../utils/errors";
import { Tag } from "@prisma/client";

export class TagService {
    /**
     * Create a new tag
     */
    async createTag(data: CreateTagDto): Promise<Tag> {
        const existing = await prisma.tag.findUnique({
            where: { name: data.name.toLowerCase() },
        });

        if (existing) {
            throw new ConflictError("Tag already exists");
        }

        return prisma.tag.create({
            data: {
                name: data.name.toLowerCase(),
                category: data.category,
            },
        });
    }

    /**
     * Create multiple tags (upsert)
     */
    async createManyTags(tags: CreateTagDto[]): Promise<Tag[]> {
        const createdTags: Tag[] = [];

        for (const tagData of tags) {
            const tag = await prisma.tag.upsert({
                where: { name: tagData.name.toLowerCase() },
                update: {},
                create: {
                    name: tagData.name.toLowerCase(),
                    category: tagData.category,
                },
            });
            createdTags.push(tag);
        }

        return createdTags;
    }

    /**
     * Get tag by ID
     */
    async getTagById(id: string): Promise<Tag> {
        const tag = await prisma.tag.findUnique({
            where: { id },
        });

        if (!tag) {
            throw new NotFoundError("Tag not found");
        }

        return tag;
    }

    /**
     * Get tag by name
     */
    async getTagByName(name: string): Promise<Tag | null> {
        return prisma.tag.findUnique({
            where: { name: name.toLowerCase() },
        });
    }

    /**
     * Get all tags
     */
    async getAllTags(category?: string): Promise<TagDto[]> {
        const where = category ? { category } : {};

        const tags = await prisma.tag.findMany({
            where,
            orderBy: { name: "asc" },
        });

        return tags.map((tag) => ({
            id: tag.id,
            name: tag.name,
            category: tag.category ?? undefined,
        }));
    }

    /**
     * Search tags
     */
    async searchTags(query: string, limit: number = 20): Promise<TagDto[]> {
        const tags = await prisma.tag.findMany({
            where: {
                name: {
                    contains: query.toLowerCase(),
                    mode: "insensitive",
                },
            },
            take: limit,
            orderBy: { name: "asc" },
        });

        return tags.map((tag) => ({
            id: tag.id,
            name: tag.name,
            category: tag.category ?? undefined,
        }));
    }

    /**
     * Get popular tags
     */
    async getPopularTags(
        limit: number = 20
    ): Promise<(TagDto & { count: number })[]> {
        const tags = await prisma.$queryRaw<(Tag & { count: bigint })[]>`
      SELECT 
        t.*,
        COUNT(mt.id)::bigint as count
      FROM tags t
      LEFT JOIN media_tags mt ON t.id = mt.tag_id
      GROUP BY t.id
      ORDER BY count DESC
      LIMIT ${limit}
    `;

        return tags.map((tag) => ({
            id: tag.id,
            name: tag.name,
            category: tag.category ?? undefined,
            count: Number(tag.count),
        }));
    }

    /**
     * Delete tag
     */
    async deleteTag(id: string): Promise<void> {
        await prisma.tag.delete({
            where: { id },
        });
    }
}

export const tagService = new TagService();
