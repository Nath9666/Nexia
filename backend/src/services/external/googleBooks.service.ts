import axios, { AxiosInstance } from "axios";
import { config } from "../../config/environment";
import { SearchResult } from "../../types";
import { ExternalApiError } from "../../utils/errors";
import { logger } from "../../utils/logger";

interface GoogleBook {
    id: string;
    volumeInfo: {
        title: string;
        authors?: string[];
        description?: string;
        imageLinks?: {
            thumbnail: string;
            smallThumbnail: string;
        };
        publishedDate?: string;
        categories?: string[];
    };
}

interface GoogleBooksSearchResponse {
    kind: string;
    totalItems: number;
    items?: GoogleBook[];
}

export class GoogleBooksService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: config.googleBooks.baseUrl,
            params: {
                key: config.googleBooks.apiKey,
            },
        });
    }

    /**
     * Search books
     */
    async searchBooks(
        query: string,
        page: number = 1
    ): Promise<SearchResult[]> {
        try {
            const startIndex = (page - 1) * 20;

            const response = await this.client.get<GoogleBooksSearchResponse>(
                "/volumes",
                {
                    params: {
                        q: query,
                        startIndex,
                        maxResults: 20,
                        langRestrict: "fr",
                    },
                }
            );

            if (!response.data.items) {
                return [];
            }

            return response.data.items.map((book) => ({
                id: book.id,
                externalId: book.id,
                title: book.volumeInfo.title,
                type: "book" as const,
                imageUrl: book.volumeInfo.imageLinks?.thumbnail?.replace(
                    "http:",
                    "https:"
                ),
                description: book.volumeInfo.description,
                releaseDate: book.volumeInfo.publishedDate,
                sourceApi: "google_books" as const,
            }));
        } catch (error) {
            logger.error("Google Books search error:", error);
            throw new ExternalApiError(
                "Google Books",
                "Failed to search books"
            );
        }
    }

    /**
     * Get book details
     */
    async getBookDetails(bookId: string): Promise<{
        data: SearchResult;
        categories: string[];
        authors: string[];
    }> {
        try {
            const response = await this.client.get<GoogleBook>(
                `/volumes/${bookId}`
            );
            const book = response.data;

            return {
                data: {
                    id: book.id,
                    externalId: book.id,
                    title: book.volumeInfo.title,
                    type: "book",
                    imageUrl: book.volumeInfo.imageLinks?.thumbnail?.replace(
                        "http:",
                        "https:"
                    ),
                    description: book.volumeInfo.description,
                    releaseDate: book.volumeInfo.publishedDate,
                    sourceApi: "google_books",
                },
                categories: book.volumeInfo.categories || [],
                authors: book.volumeInfo.authors || [],
            };
        } catch (error) {
            logger.error("Google Books get details error:", error);
            throw new ExternalApiError(
                "Google Books",
                "Failed to get book details"
            );
        }
    }

    /**
     * Get trending/new books
     */
    async getTrendingBooks(page: number = 1): Promise<SearchResult[]> {
        try {
            const startIndex = (page - 1) * 20;

            const response = await this.client.get<GoogleBooksSearchResponse>(
                "/volumes",
                {
                    params: {
                        q: "subject:fiction",
                        orderBy: "newest",
                        startIndex,
                        maxResults: 20,
                        langRestrict: "fr",
                    },
                }
            );

            if (!response.data.items) {
                return [];
            }

            return response.data.items.map((book) => ({
                id: book.id,
                externalId: book.id,
                title: book.volumeInfo.title,
                type: "book" as const,
                imageUrl: book.volumeInfo.imageLinks?.thumbnail?.replace(
                    "http:",
                    "https:"
                ),
                description: book.volumeInfo.description,
                releaseDate: book.volumeInfo.publishedDate,
                sourceApi: "google_books" as const,
            }));
        } catch (error) {
            logger.error("Google Books get trending error:", error);
            throw new ExternalApiError(
                "Google Books",
                "Failed to get trending books"
            );
        }
    }
}

export const googleBooksService = new GoogleBooksService();
