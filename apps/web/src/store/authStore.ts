import { create } from "zustand";
import { User as FirebaseUser } from "firebase/auth";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    GoogleAuthProvider,
    signInWithPopup,
} from "firebase/auth";
import { auth } from "@/config/firebase";
import { authApi, userApi } from "@/services/api";
import type { User } from "@/types";

interface AuthState {
    user: FirebaseUser | null;
    profile: User | null;
    isLoading: boolean;
    error: string | null;

    setUser: (user: FirebaseUser | null) => void;
    setProfile: (profile: User | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    login: (email: string, password: string) => Promise<void>;
    register: (
        email: string,
        password: string,
        username: string
    ) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
    fetchProfile: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    profile: null,
    isLoading: true,
    error: null,

    setUser: (user) => set({ user }),
    setProfile: (profile) => set({ profile }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    login: async (email, password) => {
        try {
            set({ isLoading: true, error: null });
            await signInWithEmailAndPassword(auth, email, password);
            await authApi.login();
            await get().fetchProfile();
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },

    register: async (email, password, username) => {
        try {
            set({ isLoading: true, error: null });
            await createUserWithEmailAndPassword(auth, email, password);
            await authApi.register(email, username);
            await get().fetchProfile();
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },

    loginWithGoogle: async () => {
        try {
            set({ isLoading: true, error: null });
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);

            try {
                await authApi.login();
            } catch {
                // Si l'utilisateur n'existe pas, on le crée
                const username =
                    result.user.displayName ||
                    result.user.email?.split("@")[0] ||
                    "user";
                await authApi.register(result.user.email!, username);
            }

            await get().fetchProfile();
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        } finally {
            set({ isLoading: false });
        }
    },

    logout: async () => {
        try {
            await firebaseSignOut(auth);
            set({ user: null, profile: null });
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },

    fetchProfile: async () => {
        try {
            const profile = await userApi.getProfile();
            set({ profile });
        } catch (error: any) {
            console.error("Failed to fetch profile:", error);
        }
    },

    updateProfile: async (data) => {
        try {
            const profile = await userApi.updateProfile(data);
            set({ profile });
        } catch (error: any) {
            set({ error: error.message });
            throw error;
        }
    },
}));
