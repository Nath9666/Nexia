import axios, { AxiosInstance } from "axios";
import { config } from "../../config/environment";
import { SearchResult } from "../../types";
import { ExternalApiError } from "../../utils/errors";
import { logger } from "../../utils/logger";

interface JikanAnime {
    mal_id: number;
    title: string;
    synopsis: string | null;
    images: {
        jpg: {
            image_url: string;
            large_image_url: string;
        };
    };
    aired: {
        from: string | null;
    };
    genres: { mal_id: number; name: string }[];
    themes: { mal_id: number; name: string }[];
}

interface JikanManga {
    mal_id: number;
    title: string;
    synopsis: string | null;
    images: {
        jpg: {
            image_url: string;
            large_image_url: string;
        };
    };
    published: {
        from: string | null;
    };
    genres: { mal_id: number; name: string }[];
    themes: { mal_id: number; name: string }[];
}

interface JikanSearchResponse<T> {
    pagination: {
        last_visible_page: number;
        has_next_page: boolean;
    };
    data: T[];
}

export class JikanService {
    private client: AxiosInstance;
    private requestQueue: Promise<unknown> = Promise.resolve();

    constructor() {
        this.client = axios.create({
            baseURL: config.jikan.baseUrl,
        });
    }

    /**
     * Rate-limited request wrapper (Jikan has 3 requests/second limit)
     */
    private async rateLimitedRequest<T>(request: () => Promise<T>): Promise<T> {
        this.requestQueue = this.requestQueue.then(async () => {
            await new Promise((resolve) => setTimeout(resolve, 350)); // 350ms delay
            return request();
        });
        return this.requestQueue as Promise<T>;
    }

    /**
     * Search anime
     */
    async searchAnime(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<JikanSearchResponse<JikanAnime>>("/anime", {
                    params: {
                        q: query,
                        page,
                        limit: 20,
                    },
                })
            );

            return response.data.data.map((anime) => ({
                id: anime.mal_id.toString(),
                externalId: anime.mal_id.toString(),
                title: anime.title,
                type: "anime" as const,
                imageUrl:
                    anime.images.jpg.large_image_url ||
                    anime.images.jpg.image_url,
                description: anime.synopsis || undefined,
                releaseDate: anime.aired.from || undefined,
                sourceApi: "jikan" as const,
            }));
        } catch (error) {
            logger.error("Jikan search anime error:", error);
            throw new ExternalApiError("Jikan", "Failed to search anime");
        }
    }

    /**
     * Search manga
     */
    async searchManga(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<JikanSearchResponse<JikanManga>>("/manga", {
                    params: {
                        q: query,
                        page,
                        limit: 20,
                    },
                })
            );

            return response.data.data.map((manga) => ({
                id: manga.mal_id.toString(),
                externalId: manga.mal_id.toString(),
                title: manga.title,
                type: "manga" as const,
                imageUrl:
                    manga.images.jpg.large_image_url ||
                    manga.images.jpg.image_url,
                description: manga.synopsis || undefined,
                releaseDate: manga.published.from || undefined,
                sourceApi: "jikan" as const,
            }));
        } catch (error) {
            logger.error("Jikan search manga error:", error);
            throw new ExternalApiError("Jikan", "Failed to search manga");
        }
    }

    /**
     * Get anime details
     */
    async getAnimeDetails(animeId: string): Promise<{
        data: SearchResult;
        genres: string[];
        themes: string[];
    }> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<{ data: JikanAnime }>(`/anime/${animeId}/full`)
            );

            const anime = response.data.data;

            return {
                data: {
                    id: anime.mal_id.toString(),
                    externalId: anime.mal_id.toString(),
                    title: anime.title,
                    type: "anime",
                    imageUrl:
                        anime.images.jpg.large_image_url ||
                        anime.images.jpg.image_url,
                    description: anime.synopsis || undefined,
                    releaseDate: anime.aired.from || undefined,
                    sourceApi: "jikan",
                },
                genres: anime.genres.map((g) => g.name),
                themes: anime.themes.map((t) => t.name),
            };
        } catch (error) {
            logger.error("Jikan get anime details error:", error);
            throw new ExternalApiError("Jikan", "Failed to get anime details");
        }
    }

    /**
     * Get manga details
     */
    async getMangaDetails(mangaId: string): Promise<{
        data: SearchResult;
        genres: string[];
        themes: string[];
    }> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<{ data: JikanManga }>(`/manga/${mangaId}/full`)
            );

            const manga = response.data.data;

            return {
                data: {
                    id: manga.mal_id.toString(),
                    externalId: manga.mal_id.toString(),
                    title: manga.title,
                    type: "manga",
                    imageUrl:
                        manga.images.jpg.large_image_url ||
                        manga.images.jpg.image_url,
                    description: manga.synopsis || undefined,
                    releaseDate: manga.published.from || undefined,
                    sourceApi: "jikan",
                },
                genres: manga.genres.map((g) => g.name),
                themes: manga.themes.map((t) => t.name),
            };
        } catch (error) {
            logger.error("Jikan get manga details error:", error);
            throw new ExternalApiError("Jikan", "Failed to get manga details");
        }
    }

    /**
     * Get top anime
     */
    async getTopAnime(page: number = 1): Promise<SearchResult[]> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<JikanSearchResponse<JikanAnime>>("/top/anime", {
                    params: { page, limit: 20 },
                })
            );

            return response.data.data.map((anime) => ({
                id: anime.mal_id.toString(),
                externalId: anime.mal_id.toString(),
                title: anime.title,
                type: "anime" as const,
                imageUrl:
                    anime.images.jpg.large_image_url ||
                    anime.images.jpg.image_url,
                description: anime.synopsis || undefined,
                releaseDate: anime.aired.from || undefined,
                sourceApi: "jikan" as const,
            }));
        } catch (error) {
            logger.error("Jikan get top anime error:", error);
            throw new ExternalApiError("Jikan", "Failed to get top anime");
        }
    }

    /**
     * Get top manga
     */
    async getTopManga(page: number = 1): Promise<SearchResult[]> {
        try {
            const response = await this.rateLimitedRequest(() =>
                this.client.get<JikanSearchResponse<JikanManga>>("/top/manga", {
                    params: { page, limit: 20 },
                })
            );

            return response.data.data.map((manga) => ({
                id: manga.mal_id.toString(),
                externalId: manga.mal_id.toString(),
                title: manga.title,
                type: "manga" as const,
                imageUrl:
                    manga.images.jpg.large_image_url ||
                    manga.images.jpg.image_url,
                description: manga.synopsis || undefined,
                releaseDate: manga.published.from || undefined,
                sourceApi: "jikan" as const,
            }));
        } catch (error) {
            logger.error("Jikan get top manga error:", error);
            throw new ExternalApiError("Jikan", "Failed to get top manga");
        }
    }
}

export const jikanService = new JikanService();
