import axios, { AxiosInstance, AxiosError } from "axios";
import { auth } from "../config/firebase";
import { API_URL } from "../constants";

class ApiService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_URL,
            timeout: 10000,
            headers: {
                "Content-Type": "application/json",
            },
        });

        // Request interceptor to add auth token
        this.client.interceptors.request.use(
            async (config) => {
                const user = auth.currentUser;
                if (user) {
                    const token = await user.getIdToken();
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor for error handling
        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                if (error.response?.status === 401) {
                    // Handle unauthorized
                    auth.signOut();
                }
                return Promise.reject(error);
            }
        );
    }

    // Auth
    async register(username: string, email: string) {
        return this.client.post("/auth/register", { username, email });
    }

    async getProfile() {
        return this.client.get("/auth/profile");
    }

    async checkUser() {
        return this.client.get("/auth/check");
    }

    // Search
    async search(query: string, type?: string, page: number = 1) {
        return this.client.get("/search", { params: { q: query, type, page } });
    }

    async getTrending(type?: string, page: number = 1) {
        return this.client.get("/search/trending", { params: { type, page } });
    }

    async getMediaDetails(source: string, type: string, externalId: string) {
        return this.client.get(
            `/search/details/${source}/${type}/${externalId}`
        );
    }

    // Tracking
    async addToTracking(data: {
        mediaId: string;
        status?: string;
        rating?: number;
        notes?: string;
    }) {
        return this.client.post("/tracking", data);
    }

    async getTracking(params?: {
        page?: number;
        limit?: number;
        status?: string;
        type?: string;
        favorite?: boolean;
    }) {
        return this.client.get("/tracking", { params });
    }

    async updateTracking(
        mediaId: string,
        data: {
            status?: string;
            timeSpent?: number;
            progress?: number;
            rating?: number;
            notes?: string;
            isFavorite?: boolean;
        }
    ) {
        return this.client.patch(`/tracking/${mediaId}`, data);
    }

    async removeFromTracking(mediaId: string) {
        return this.client.delete(`/tracking/${mediaId}`);
    }

    async logTime(mediaId: string, minutes: number) {
        return this.client.post(`/tracking/${mediaId}/time`, { minutes });
    }

    // Stats
    async getStats() {
        return this.client.get("/stats");
    }

    async getTimeStats() {
        return this.client.get("/stats/time");
    }

    async getHeatmap(days?: number) {
        return this.client.get("/stats/heatmap", { params: { days } });
    }

    // Recommendations
    async getRecommendations(params?: { limit?: number; types?: string }) {
        return this.client.get("/recommendations", { params });
    }

    async getCrossMediaRecommendations(mediaId: string, types?: string) {
        return this.client.get(`/recommendations/cross/${mediaId}`, {
            params: { types },
        });
    }
}

export const api = new ApiService();
