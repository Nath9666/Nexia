import { Request, Response, NextFunction } from "express";
import {
    tmdbService,
    rawgService,
    jikanService,
    googleBooksService,
} from "../services/external";
import { mediaService } from "../services/media.service";
import { tagService } from "../services/tag.service";
import { sendSuccess } from "../utils/response";
import { MediaType } from "@prisma/client";
import { SearchResult } from "../types";

export class SearchController {
    /**
     * Universal search across all media types
     */
    async search(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const query = req.query.q as string;
            const type = req.query.type as MediaType | undefined;
            const page = parseInt(req.query.page as string) || 1;

            let results: SearchResult[] = [];

            if (!type) {
                // Search all types in parallel
                const [movies, series, games, anime, manga, books] =
                    await Promise.allSettled([
                        tmdbService.searchMovies(query, page),
                        tmdbService.searchTVShows(query, page),
                        rawgService.searchGames(query, page),
                        jikanService.searchAnime(query, page),
                        jikanService.searchManga(query, page),
                        googleBooksService.searchBooks(query, page),
                    ]);

                results = [
                    ...(movies.status === "fulfilled" ? movies.value : []),
                    ...(series.status === "fulfilled" ? series.value : []),
                    ...(games.status === "fulfilled" ? games.value : []),
                    ...(anime.status === "fulfilled" ? anime.value : []),
                    ...(manga.status === "fulfilled" ? manga.value : []),
                    ...(books.status === "fulfilled" ? books.value : []),
                ];
            } else {
                // Search specific type
                results = await this.searchByType(query, type, page);
            }

            sendSuccess(res, results);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Search by specific media type
     */
    private async searchByType(
        query: string,
        type: MediaType,
        page: number
    ): Promise<SearchResult[]> {
        switch (type) {
            case "movie":
                return tmdbService.searchMovies(query, page);
            case "serie":
                return tmdbService.searchTVShows(query, page);
            case "game":
                return rawgService.searchGames(query, page);
            case "anime":
                return jikanService.searchAnime(query, page);
            case "manga":
            case "manwha":
                return jikanService.searchManga(query, page);
            case "book":
                return googleBooksService.searchBooks(query, page);
            default:
                return [];
        }
    }

    /**
     * Get details and save to database
     */
    async getDetails(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const { externalId, type, source } = req.params;

            const details = await this.fetchAndSaveMedia(
                externalId,
                type as MediaType,
                source
            );

            sendSuccess(res, details);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Fetch from external API and save to database
     */
    private async fetchAndSaveMedia(
        externalId: string,
        type: MediaType,
        source: string
    ): Promise<{ id: string; title: string; tags: string[] }> {
        let data: SearchResult;
        let tags: string[] = [];

        switch (source) {
            case "tmdb":
                if (type === "movie") {
                    const movieDetails = await tmdbService.getMovieDetails(
                        externalId
                    );
                    data = movieDetails.data;
                    tags = movieDetails.genres;
                } else {
                    const showDetails = await tmdbService.getTVShowDetails(
                        externalId
                    );
                    data = showDetails.data;
                    tags = showDetails.genres;
                }
                break;

            case "rawg":
                const gameDetails = await rawgService.getGameDetails(
                    externalId
                );
                data = gameDetails.data;
                tags = [...gameDetails.genres, ...gameDetails.tags];
                break;

            case "jikan":
                if (type === "anime") {
                    const animeDetails = await jikanService.getAnimeDetails(
                        externalId
                    );
                    data = animeDetails.data;
                    tags = [...animeDetails.genres, ...animeDetails.themes];
                } else {
                    const mangaDetails = await jikanService.getMangaDetails(
                        externalId
                    );
                    data = mangaDetails.data;
                    tags = [...mangaDetails.genres, ...mangaDetails.themes];
                }
                break;

            case "google_books":
                const bookDetails = await googleBooksService.getBookDetails(
                    externalId
                );
                data = bookDetails.data;
                tags = bookDetails.categories;
                break;

            default:
                throw new Error(`Unknown source: ${source}`);
        }

        // Save media to database
        const media = await mediaService.upsertMedia({
            externalId: data.externalId,
            title: data.title,
            type,
            imageUrl: data.imageUrl,
            description: data.description,
            releaseDate: data.releaseDate
                ? new Date(data.releaseDate)
                : undefined,
            sourceApi: source as "tmdb" | "rawg" | "jikan" | "google_books",
        });

        // Create and link tags
        if (tags.length > 0) {
            const createdTags = await tagService.createManyTags(
                tags.map((name) => ({ name, category: "genre" }))
            );
            await mediaService.addTagsToMedia(
                media.id,
                createdTags.map((t) => t.id)
            );
        }

        return {
            id: media.id,
            title: media.title,
            tags,
        };
    }

    /**
     * Get trending/popular content
     */
    async getTrending(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const type = req.query.type as MediaType | undefined;
            const page = parseInt(req.query.page as string) || 1;

            let results: SearchResult[] = [];

            if (!type) {
                const [movies, anime, games] = await Promise.allSettled([
                    tmdbService.getPopularMovies(page),
                    jikanService.getTopAnime(page),
                    rawgService.getPopularGames(page),
                ]);

                results = [
                    ...(movies.status === "fulfilled"
                        ? movies.value.slice(0, 5)
                        : []),
                    ...(anime.status === "fulfilled"
                        ? anime.value.slice(0, 5)
                        : []),
                    ...(games.status === "fulfilled"
                        ? games.value.slice(0, 5)
                        : []),
                ];
            } else {
                results = await this.getTrendingByType(type, page);
            }

            sendSuccess(res, results);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get trending by specific type
     */
    private async getTrendingByType(
        type: MediaType,
        page: number
    ): Promise<SearchResult[]> {
        switch (type) {
            case "movie":
                return tmdbService.getPopularMovies(page);
            case "anime":
                return jikanService.getTopAnime(page);
            case "manga":
                return jikanService.getTopManga(page);
            case "game":
                return rawgService.getPopularGames(page);
            case "book":
                return googleBooksService.getTrendingBooks(page);
            default:
                return [];
        }
    }
}

export const searchController = new SearchController();
