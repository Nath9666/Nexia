import axios, { AxiosInstance } from "axios";
import { config } from "../../config/environment";
import { SearchResult } from "../../types";
import { ExternalApiError } from "../../utils/errors";
import { logger } from "../../utils/logger";

interface RAWGGame {
    id: number;
    name: string;
    description_raw?: string;
    background_image: string | null;
    released: string;
    genres: { id: number; name: string }[];
    tags: { id: number; name: string }[];
}

interface RAWGSearchResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: RAWGGame[];
}

export class RAWGService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: config.rawg.baseUrl,
            params: {
                key: config.rawg.apiKey,
            },
        });
    }

    /**
     * Search games
     */
    async searchGames(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const response = await this.client.get<RAWGSearchResponse>(
                "/games",
                {
                    params: {
                        search: query,
                        page,
                        page_size: 20,
                    },
                }
            );

            return response.data.results.map((game) => ({
                id: game.id.toString(),
                externalId: game.id.toString(),
                title: game.name,
                type: "game" as const,
                imageUrl: game.background_image || undefined,
                description: game.description_raw,
                releaseDate: game.released,
                sourceApi: "rawg" as const,
            }));
        } catch (error) {
            logger.error("RAWG search games error:", error);
            throw new ExternalApiError("RAWG", "Failed to search games");
        }
    }

    /**
     * Get game details
     */
    async getGameDetails(gameId: string): Promise<{
        data: SearchResult;
        genres: string[];
        tags: string[];
    }> {
        try {
            const response = await this.client.get<RAWGGame>(
                `/games/${gameId}`
            );
            const game = response.data;

            return {
                data: {
                    id: game.id.toString(),
                    externalId: game.id.toString(),
                    title: game.name,
                    type: "game",
                    imageUrl: game.background_image || undefined,
                    description: game.description_raw,
                    releaseDate: game.released,
                    sourceApi: "rawg",
                },
                genres: game.genres.map((g) => g.name),
                tags: game.tags.slice(0, 10).map((t) => t.name),
            };
        } catch (error) {
            logger.error("RAWG get game details error:", error);
            throw new ExternalApiError("RAWG", "Failed to get game details");
        }
    }

    /**
     * Get popular games
     */
    async getPopularGames(page: number = 1): Promise<SearchResult[]> {
        try {
            const response = await this.client.get<RAWGSearchResponse>(
                "/games",
                {
                    params: {
                        ordering: "-rating",
                        page,
                        page_size: 20,
                    },
                }
            );

            return response.data.results.map((game) => ({
                id: game.id.toString(),
                externalId: game.id.toString(),
                title: game.name,
                type: "game" as const,
                imageUrl: game.background_image || undefined,
                description: game.description_raw,
                releaseDate: game.released,
                sourceApi: "rawg" as const,
            }));
        } catch (error) {
            logger.error("RAWG get popular games error:", error);
            throw new ExternalApiError("RAWG", "Failed to get popular games");
        }
    }
}

export const rawgService = new RAWGService();
