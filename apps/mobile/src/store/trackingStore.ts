import { create } from "zustand";
import { api } from "../services/api";

interface Media {
    id: string;
    externalId: string;
    title: string;
    type: string;
    imageUrl?: string;
    description?: string;
    sourceApi: string;
}

interface UserMedia {
    id: string;
    mediaId: string;
    status: string;
    timeSpent: number;
    progress: number;
    rating?: number;
    notes?: string;
    isFavorite: boolean;
    media: Media;
}

interface TrackingState {
    items: UserMedia[];
    isLoading: boolean;
    currentPage: number;
    totalPages: number;
    filters: {
        status?: string;
        type?: string;
        favorite?: boolean;
    };
    fetchTracking: (page?: number) => Promise<void>;
    addToTracking: (mediaId: string, status?: string) => Promise<void>;
    updateTracking: (
        mediaId: string,
        data: Partial<UserMedia>
    ) => Promise<void>;
    removeFromTracking: (mediaId: string) => Promise<void>;
    setFilters: (filters: TrackingState["filters"]) => void;
    logTime: (mediaId: string, minutes: number) => Promise<void>;
}

export const useTrackingStore = create<TrackingState>((set, get) => ({
    items: [],
    isLoading: false,
    currentPage: 1,
    totalPages: 1,
    filters: {},

    fetchTracking: async (page = 1) => {
        set({ isLoading: true });
        try {
            const { filters } = get();
            const response = await api.getTracking({
                page,
                limit: 20,
                ...filters,
            });

            const { data, meta } = response.data;

            set({
                items: page === 1 ? data : [...get().items, ...data],
                currentPage: meta.page,
                totalPages: meta.totalPages,
            });
        } catch (error) {
            console.error("Failed to fetch tracking:", error);
        } finally {
            set({ isLoading: false });
        }
    },

    addToTracking: async (mediaId, status = "planned") => {
        try {
            await api.addToTracking({ mediaId, status });
            get().fetchTracking(1);
        } catch (error) {
            console.error("Failed to add to tracking:", error);
            throw error;
        }
    },

    updateTracking: async (mediaId, data) => {
        try {
            await api.updateTracking(mediaId, data);
            set({
                items: get().items.map((item) =>
                    item.mediaId === mediaId ? { ...item, ...data } : item
                ),
            });
        } catch (error) {
            console.error("Failed to update tracking:", error);
            throw error;
        }
    },

    removeFromTracking: async (mediaId) => {
        try {
            await api.removeFromTracking(mediaId);
            set({
                items: get().items.filter((item) => item.mediaId !== mediaId),
            });
        } catch (error) {
            console.error("Failed to remove from tracking:", error);
            throw error;
        }
    },

    setFilters: (filters) => {
        set({ filters });
        get().fetchTracking(1);
    },

    logTime: async (mediaId, minutes) => {
        try {
            await api.logTime(mediaId, minutes);
            set({
                items: get().items.map((item) =>
                    item.mediaId === mediaId
                        ? { ...item, timeSpent: item.timeSpent + minutes }
                        : item
                ),
            });
        } catch (error) {
            console.error("Failed to log time:", error);
            throw error;
        }
    },
}));
