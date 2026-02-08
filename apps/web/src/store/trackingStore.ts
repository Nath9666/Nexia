import { create } from "zustand";
import { trackingApi, statsApi, recommendationsApi } from "@/services/api";
import type {
    UserMedia,
    Stats,
    Recommendation,
    TrackingStatus,
    MediaType,
} from "@/types";

interface TrackingState {
    items: UserMedia[];
    filteredItems: UserMedia[];
    stats: Stats | null;
    recommendations: Recommendation[];
    isLoading: boolean;
    error: string | null;

    // Filtres
    statusFilter: TrackingStatus | null;
    typeFilter: MediaType | null;

    // Actions
    setStatusFilter: (status: TrackingStatus | null) => void;
    setTypeFilter: (type: MediaType | null) => void;

    fetchItems: () => Promise<void>;
    fetchStats: () => Promise<void>;
    fetchRecommendations: () => Promise<void>;

    addItem: (mediaId: string, status: TrackingStatus) => Promise<UserMedia>;
    updateItem: (id: string, data: Partial<UserMedia>) => Promise<void>;
    deleteItem: (id: string) => Promise<void>;
    updateProgress: (id: string, progress: number) => Promise<void>;
    rateItem: (id: string, rating: number) => Promise<void>;
}

export const useTrackingStore = create<TrackingState>((set, get) => ({
    items: [],
    filteredItems: [],
    stats: null,
    recommendations: [],
    isLoading: false,
    error: null,
    statusFilter: null,
    typeFilter: null,

    setStatusFilter: (status) => {
        set({ statusFilter: status });
        get().applyFilters();
    },

    setTypeFilter: (type) => {
        set({ typeFilter: type });
        get().applyFilters();
    },

    applyFilters: () => {
        const { items, statusFilter, typeFilter } = get();
        let filtered = [...items];

        if (statusFilter) {
            filtered = filtered.filter((item) => item.status === statusFilter);
        }

        if (typeFilter) {
            filtered = filtered.filter(
                (item) => item.media.type === typeFilter
            );
        }

        set({ filteredItems: filtered });
    },

    fetchItems: async () => {
        try {
            set({ isLoading: true, error: null });
            const items = await trackingApi.getAll();
            set({ items, filteredItems: items });
            get().applyFilters();
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    fetchStats: async () => {
        try {
            const stats = await statsApi.getStats();
            set({ stats });
        } catch (error: any) {
            console.error("Failed to fetch stats:", error);
        }
    },

    fetchRecommendations: async () => {
        try {
            const recommendations = await recommendationsApi.getRecommendations(
                20
            );
            set({ recommendations });
        } catch (error: any) {
            console.error("Failed to fetch recommendations:", error);
        }
    },

    addItem: async (mediaId, status) => {
        try {
            set({ isLoading: true });
            const item = await trackingApi.add(mediaId, status);
            set((state) => ({
                items: [item, ...state.items],
                filteredItems: [item, ...state.filteredItems],
            }));
            return item;
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },

    updateItem: async (id, data) => {
        try {
            const updatedItem = await trackingApi.update(id, data);
            set((state) => ({
                items: state.items.map((item) =>
                    item.id === id ? updatedItem : item
                ),
                filteredItems: state.filteredItems.map((item) =>
                    item.id === id ? updatedItem : item
                ),
            }));
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },

    deleteItem: async (id) => {
        try {
            await trackingApi.delete(id);
            set((state) => ({
                items: state.items.filter((item) => item.id !== id),
                filteredItems: state.filteredItems.filter(
                    (item) => item.id !== id
                ),
            }));
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },

    updateProgress: async (id, progress) => {
        try {
            const updatedItem = await trackingApi.updateProgress(id, progress);
            set((state) => ({
                items: state.items.map((item) =>
                    item.id === id ? updatedItem : item
                ),
                filteredItems: state.filteredItems.map((item) =>
                    item.id === id ? updatedItem : item
                ),
            }));
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },

    rateItem: async (id, rating) => {
        try {
            const updatedItem = await trackingApi.rate(id, rating);
            set((state) => ({
                items: state.items.map((item) =>
                    item.id === id ? updatedItem : item
                ),
                filteredItems: state.filteredItems.map((item) =>
                    item.id === id ? updatedItem : item
                ),
            }));
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },
}));
