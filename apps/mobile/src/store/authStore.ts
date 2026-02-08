import { create } from "zustand";
import { User } from "firebase/auth";
import { api } from "../services/api";

interface UserProfile {
    id: string;
    username: string;
    email: string;
    avatarUrl?: string;
}

interface AuthState {
    user: User | null;
    profile: UserProfile | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    setUser: (user: User | null) => void;
    setProfile: (profile: UserProfile | null) => void;
    setLoading: (loading: boolean) => void;
    fetchProfile: () => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    profile: null,
    isLoading: true,
    isAuthenticated: false,

    setUser: (user) => {
        set({ user, isAuthenticated: !!user });
    },

    setProfile: (profile) => {
        set({ profile });
    },

    setLoading: (isLoading) => {
        set({ isLoading });
    },

    fetchProfile: async () => {
        try {
            const response = await api.getProfile();
            set({ profile: response.data.data });
        } catch (error) {
            console.error("Failed to fetch profile:", error);
        }
    },

    logout: () => {
        set({ user: null, profile: null, isAuthenticated: false });
    },
}));
