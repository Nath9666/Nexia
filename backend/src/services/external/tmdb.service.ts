import axios, { AxiosInstance } from "axios";
import { config } from "../../config/environment";
import { SearchResult } from "../../types";
import { ExternalApiError } from "../../utils/errors";
import { logger } from "../../utils/logger";

interface TMDBMovie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    release_date: string;
    genre_ids: number[];
}

interface TMDBTVShow {
    id: number;
    name: string;
    overview: string;
    poster_path: string | null;
    first_air_date: string;
    genre_ids: number[];
}

interface TMDBSearchResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

interface TMDBGenre {
    id: number;
    name: string;
}

export class TMDBService {
    private client: AxiosInstance;
    private imageBaseUrl = "https://image.tmdb.org/t/p/w500";
    private genreCache: Map<number, string> = new Map();

    constructor() {
        this.client = axios.create({
            baseURL: config.tmdb.baseUrl,
            params: {
                api_key: config.tmdb.apiKey,
                language: "fr-FR",
            },
        });

        this.initGenreCache();
    }

    /**
     * Initialize genre cache
     */
    private async initGenreCache(): Promise<void> {
        try {
            const [movieGenres, tvGenres] = await Promise.all([
                this.client.get<{ genres: TMDBGenre[] }>("/genre/movie/list"),
                this.client.get<{ genres: TMDBGenre[] }>("/genre/tv/list"),
            ]);

            movieGenres.data.genres.forEach((g) =>
                this.genreCache.set(g.id, g.name)
            );
            tvGenres.data.genres.forEach((g) =>
                this.genreCache.set(g.id, g.name)
            );
        } catch (error) {
            logger.warn("Failed to initialize TMDB genre cache");
        }
    }

    /**
     * Search movies
     */
    async searchMovies(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const response = await this.client.get<
                TMDBSearchResponse<TMDBMovie>
            >("/search/movie", {
                params: { query, page },
            });

            return response.data.results.map((movie) => ({
                id: movie.id.toString(),
                externalId: movie.id.toString(),
                title: movie.title,
                type: "movie" as const,
                imageUrl: movie.poster_path
                    ? `${this.imageBaseUrl}${movie.poster_path}`
                    : undefined,
                description: movie.overview,
                releaseDate: movie.release_date,
                sourceApi: "tmdb" as const,
            }));
        } catch (error) {
            logger.error("TMDB search movies error:", error);
            throw new ExternalApiError("TMDB", "Failed to search movies");
        }
    }

    /**
     * Search TV shows
     */
    async searchTVShows(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const response = await this.client.get<
                TMDBSearchResponse<TMDBTVShow>
            >("/search/tv", {
                params: { query, page },
            });

            return response.data.results.map((show) => ({
                id: show.id.toString(),
                externalId: show.id.toString(),
                title: show.name,
                type: "serie" as const,
                imageUrl: show.poster_path
                    ? `${this.imageBaseUrl}${show.poster_path}`
                    : undefined,
                description: show.overview,
                releaseDate: show.first_air_date,
                sourceApi: "tmdb" as const,
            }));
        } catch (error) {
            logger.error("TMDB search TV shows error:", error);
            throw new ExternalApiError("TMDB", "Failed to search TV shows");
        }
    }

    /**
     * Get movie details
     */
    async getMovieDetails(movieId: string): Promise<{
        data: SearchResult;
        genres: string[];
    }> {
        try {
            const response = await this.client.get<
                TMDBMovie & { genres: TMDBGenre[] }
            >(`/movie/${movieId}`);

            const movie = response.data;

            return {
                data: {
                    id: movie.id.toString(),
                    externalId: movie.id.toString(),
                    title: movie.title,
                    type: "movie",
                    imageUrl: movie.poster_path
                        ? `${this.imageBaseUrl}${movie.poster_path}`
                        : undefined,
                    description: movie.overview,
                    releaseDate: movie.release_date,
                    sourceApi: "tmdb",
                },
                genres: movie.genres.map((g) => g.name),
            };
        } catch (error) {
            logger.error("TMDB get movie details error:", error);
            throw new ExternalApiError("TMDB", "Failed to get movie details");
        }
    }

    /**
     * Get TV show details
     */
    async getTVShowDetails(showId: string): Promise<{
        data: SearchResult;
        genres: string[];
    }> {
        try {
            const response = await this.client.get<
                TMDBTVShow & { genres: TMDBGenre[] }
            >(`/tv/${showId}`);

            const show = response.data;

            return {
                data: {
                    id: show.id.toString(),
                    externalId: show.id.toString(),
                    title: show.name,
                    type: "serie",
                    imageUrl: show.poster_path
                        ? `${this.imageBaseUrl}${show.poster_path}`
                        : undefined,
                    description: show.overview,
                    releaseDate: show.first_air_date,
                    sourceApi: "tmdb",
                },
                genres: show.genres.map((g) => g.name),
            };
        } catch (error) {
            logger.error("TMDB get TV show details error:", error);
            throw new ExternalApiError("TMDB", "Failed to get TV show details");
        }
    }

    /**
     * Get popular movies
     */
    async getPopularMovies(page: number = 1): Promise<SearchResult[]> {
        try {
            const response = await this.client.get<
                TMDBSearchResponse<TMDBMovie>
            >("/movie/popular", {
                params: { page },
            });

            return response.data.results.map((movie) => ({
                id: movie.id.toString(),
                externalId: movie.id.toString(),
                title: movie.title,
                type: "movie" as const,
                imageUrl: movie.poster_path
                    ? `${this.imageBaseUrl}${movie.poster_path}`
                    : undefined,
                description: movie.overview,
                releaseDate: movie.release_date,
                sourceApi: "tmdb" as const,
            }));
        } catch (error) {
            logger.error("TMDB get popular movies error:", error);
            throw new ExternalApiError("TMDB", "Failed to get popular movies");
        }
    }

    /**
     * Get genre name by ID
     */
    getGenreName(genreId: number): string | undefined {
        return this.genreCache.get(genreId);
    }
}

export const tmdbService = new TMDBService();
