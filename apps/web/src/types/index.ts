export interface User {
    id: string;
    firebaseUid: string;
    email: string;
    username: string;
    avatarUrl?: string;
    preferences?: UserPreferences;
    createdAt: string;
    updatedAt: string;
}

export interface UserPreferences {
    favoriteMediaTypes: MediaType[];
    notifications: boolean;
    theme: "dark" | "light";
}

export type MediaType =
    | "movie"
    | "series"
    | "anime"
    | "manga"
    | "manwha"
    | "book"
    | "game";

export type TrackingStatus =
    | "to_consume"
    | "in_progress"
    | "completed"
    | "dropped"
    | "on_hold";

export interface Media {
    id: string;
    externalId: string;
    type: MediaType;
    sourceApi: string;
    title: string;
    originalTitle?: string;
    description?: string;
    coverImage?: string;
    backdropImage?: string;
    releaseDate?: string;
    duration?: number;
    episodeCount?: number;
    chapterCount?: number;
    rating?: number;
    genres?: string[];
    tags?: Tag[];
    createdAt: string;
    updatedAt: string;
}

export interface Tag {
    id: string;
    name: string;
    category?: string;
}

export interface UserMedia {
    id: string;
    userId: string;
    mediaId: string;
    media: Media;
    status: TrackingStatus;
    progress?: number;
    rating?: number;
    notes?: string;
    startedAt?: string;
    completedAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Stats {
    totalItems: number;
    byType: Record<MediaType, number>;
    byStatus: Record<TrackingStatus, number>;
    totalTimeSpent: number;
    timeByType: Record<MediaType, number>;
    completionRate: number;
    averageRating: number;
    recentActivity: ActivityItem[];
    monthlyProgress: MonthlyProgress[];
}

export interface ActivityItem {
    id: string;
    mediaTitle: string;
    mediaType: MediaType;
    action: string;
    date: string;
}

export interface MonthlyProgress {
    month: string;
    completed: number;
    added: number;
}

export interface Recommendation {
    media: Media;
    score: number;
    reason: string;
    matchingTags: string[];
}

export interface SearchResult {
    media: Media[];
    total: number;
    page: number;
    totalPages: number;
}
