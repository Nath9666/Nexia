import axios from "axios";
import { auth } from "@/config/firebase";
import { API_URL } from "@/config/constants";
import type {
    User,
    Media,
    UserMedia,
    Stats,
    Recommendation,
    SearchResult,
    TrackingStatus,
    MediaType,
} from "@/types";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(async (config) => {
    const user = auth.currentUser;
    if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expiré ou invalide
            auth.signOut();
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authApi = {
    register: async (email: string, username: string): Promise<User> => {
        const response = await api.post("/auth/register", { email, username });
        return response.data.user;
    },

    login: async (): Promise<User> => {
        const response = await api.post("/auth/login");
        return response.data.user;
    },
};

// User API
export const userApi = {
    getProfile: async (): Promise<User> => {
        const response = await api.get("/user/profile");
        return response.data.user;
    },

    updateProfile: async (data: Partial<User>): Promise<User> => {
        const response = await api.put("/user/profile", data);
        return response.data.user;
    },

    updatePreferences: async (
        preferences: User["preferences"]
    ): Promise<User> => {
        const response = await api.put("/user/preferences", preferences);
        return response.data.user;
    },
};

// Media API
export const mediaApi = {
    getById: async (id: string): Promise<Media> => {
        const response = await api.get(`/media/${id}`);
        return response.data.media;
    },

    getByExternalId: async (
        externalId: string,
        type: MediaType
    ): Promise<Media> => {
        const response = await api.get(`/media/external/${externalId}`, {
            params: { type },
        });
        return response.data.media;
    },
};

// Search API
export const searchApi = {
    search: async (
        query: string,
        type?: MediaType,
        page = 1
    ): Promise<SearchResult> => {
        const response = await api.get("/search", {
            params: { q: query, type, page },
        });
        return response.data;
    },

    searchByType: async (
        type: MediaType,
        query: string,
        page = 1
    ): Promise<SearchResult> => {
        const response = await api.get(`/search/${type}`, {
            params: { q: query, page },
        });
        return response.data;
    },
};

// Tracking API
export const trackingApi = {
    getAll: async (
        status?: TrackingStatus,
        type?: MediaType
    ): Promise<UserMedia[]> => {
        const response = await api.get("/tracking", {
            params: { status, type },
        });
        return response.data.items;
    },

    getById: async (id: string): Promise<UserMedia> => {
        const response = await api.get(`/tracking/${id}`);
        return response.data.item;
    },

    add: async (
        mediaId: string,
        status: TrackingStatus
    ): Promise<UserMedia> => {
        const response = await api.post("/tracking", { mediaId, status });
        return response.data.item;
    },

    update: async (
        id: string,
        data: Partial<UserMedia>
    ): Promise<UserMedia> => {
        const response = await api.put(`/tracking/${id}`, data);
        return response.data.item;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/tracking/${id}`);
    },

    updateProgress: async (
        id: string,
        progress: number
    ): Promise<UserMedia> => {
        const response = await api.put(`/tracking/${id}/progress`, {
            progress,
        });
        return response.data.item;
    },

    rate: async (id: string, rating: number): Promise<UserMedia> => {
        const response = await api.put(`/tracking/${id}/rating`, { rating });
        return response.data.item;
    },
};

// Stats API
export const statsApi = {
    getStats: async (): Promise<Stats> => {
        const response = await api.get("/stats");
        return response.data.stats;
    },

    getTimeStats: async (period?: string): Promise<Stats["timeByType"]> => {
        const response = await api.get("/stats/time", { params: { period } });
        return response.data.timeStats;
    },
};

// Recommendations API
export const recommendationsApi = {
    getRecommendations: async (limit = 10): Promise<Recommendation[]> => {
        const response = await api.get("/recommendations", {
            params: { limit },
        });
        return response.data.recommendations;
    },

    getByType: async (
        type: MediaType,
        limit = 10
    ): Promise<Recommendation[]> => {
        const response = await api.get(`/recommendations/${type}`, {
            params: { limit },
        });
        return response.data.recommendations;
    },

    getSimilar: async (
        mediaId: string,
        limit = 10
    ): Promise<Recommendation[]> => {
        const response = await api.get(`/recommendations/similar/${mediaId}`, {
            params: { limit },
        });
        return response.data.recommendations;
    },
};

export default api;
