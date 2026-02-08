import { create } from "zustand";
import { searchApi } from "@/services/api";
import type { Media, MediaType, SearchResult } from "@/types";

interface SearchState {
    query: string;
    results: Media[];
    totalResults: number;
    currentPage: number;
    totalPages: number;
    selectedType: MediaType | null;
    isLoading: boolean;
    error: string | null;
    recentSearches: string[];

    setQuery: (query: string) => void;
    setSelectedType: (type: MediaType | null) => void;
    search: (query?: string) => Promise<void>;
    loadMore: () => Promise<void>;
    clearResults: () => void;
    addRecentSearch: (query: string) => void;
}

const MAX_RECENT_SEARCHES = 10;

export const useSearchStore = create<SearchState>((set, get) => ({
    query: "",
    results: [],
    totalResults: 0,
    currentPage: 1,
    totalPages: 0,
    selectedType: null,
    isLoading: false,
    error: null,
    recentSearches: JSON.parse(localStorage.getItem("recentSearches") || "[]"),

    setQuery: (query) => set({ query }),

    setSelectedType: (type) => {
        set({ selectedType: type, results: [], currentPage: 1 });
        if (get().query) {
            get().search();
        }
    },

    search: async (searchQuery?: string) => {
        const query = searchQuery || get().query;
        if (!query.trim()) return;

        try {
            set({ isLoading: true, error: null, currentPage: 1 });
            const { selectedType } = get();

            let result: SearchResult;
            if (selectedType) {
                result = await searchApi.searchByType(selectedType, query);
            } else {
                result = await searchApi.search(query);
            }

            set({
                results: result.media,
                totalResults: result.total,
                totalPages: result.totalPages,
            });

            get().addRecentSearch(query);
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    loadMore: async () => {
        const { query, currentPage, totalPages, selectedType, results } = get();
        if (currentPage >= totalPages) return;

        try {
            set({ isLoading: true });
            const nextPage = currentPage + 1;

            let result: SearchResult;
            if (selectedType) {
                result = await searchApi.searchByType(
                    selectedType,
                    query,
                    nextPage
                );
            } else {
                result = await searchApi.search(query, undefined, nextPage);
            }

            set({
                results: [...results, ...result.media],
                currentPage: nextPage,
            });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    clearResults: () =>
        set({ results: [], totalResults: 0, currentPage: 1, totalPages: 0 }),

    addRecentSearch: (query) => {
        const { recentSearches } = get();
        const filtered = recentSearches.filter((s) => s !== query);
        const updated = [query, ...filtered].slice(0, MAX_RECENT_SEARCHES);
        localStorage.setItem("recentSearches", JSON.stringify(updated));
        set({ recentSearches: updated });
    },
}));
