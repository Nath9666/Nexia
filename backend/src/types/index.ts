import { MediaType, SourceApi, TrackingStatus } from "@prisma/client";

// ===========================================
// COMMON TYPES
// ===========================================
export interface PaginationParams {
    page: number;
    limit: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// ===========================================
// USER TYPES
// ===========================================
export interface CreateUserDto {
    firebaseUid: string;
    username: string;
    email: string;
    avatarUrl?: string;
}

export interface UpdateUserDto {
    username?: string;
    avatarUrl?: string;
}

// ===========================================
// MEDIA TYPES
// ===========================================
export interface MediaDto {
    id: string;
    externalId: string;
    title: string;
    type: MediaType;
    imageUrl?: string;
    description?: string;
    releaseDate?: Date;
    sourceApi: SourceApi;
    tags?: TagDto[];
}

export interface CreateMediaDto {
    externalId: string;
    title: string;
    type: MediaType;
    imageUrl?: string;
    description?: string;
    releaseDate?: Date;
    sourceApi: SourceApi;
    metadata?: Record<string, unknown>;
}

// ===========================================
// TAG TYPES
// ===========================================
export interface TagDto {
    id: string;
    name: string;
    category?: string;
}

export interface CreateTagDto {
    name: string;
    category?: string;
}

// ===========================================
// TRACKING TYPES
// ===========================================
export interface UserMediaDto {
    id: string;
    userId: string;
    mediaId: string;
    status: TrackingStatus;
    timeSpent: number;
    progress: number;
    rating?: number;
    notes?: string;
    isFavorite: boolean;
    startedAt?: Date;
    finishedAt?: Date;
    media?: MediaDto;
}

export interface CreateUserMediaDto {
    mediaId: string;
    status?: TrackingStatus;
    timeSpent?: number;
    progress?: number;
    rating?: number;
    notes?: string;
    isFavorite?: boolean;
}

export interface UpdateUserMediaDto {
    status?: TrackingStatus;
    timeSpent?: number;
    progress?: number;
    rating?: number;
    notes?: string;
    isFavorite?: boolean;
    startedAt?: Date;
    finishedAt?: Date;
}

// ===========================================
// STATS TYPES
// ===========================================
export interface TimeStats {
    daily: number;
    weekly: number;
    monthly: number;
    allTime: number;
}

export interface MediaTypeDistribution {
    type: MediaType;
    count: number;
    timeSpent: number;
    percentage: number;
}

export interface UserStats {
    totalMedia: number;
    completed: number;
    ongoing: number;
    planned: number;
    dropped: number;
    totalTimeSpent: number;
    timeStats: TimeStats;
    mediaDistribution: MediaTypeDistribution[];
    averageRating: number;
    favorites: number;
}

export interface ActivityHeatmap {
    date: string;
    count: number;
    timeSpent: number;
}

// ===========================================
// RECOMMENDATION TYPES
// ===========================================
export interface RecommendationDto {
    media: MediaDto;
    score: number;
    reasons: string[];
    matchedTags: TagDto[];
}

export interface RecommendationParams {
    userId: string;
    mediaTypes?: MediaType[];
    limit?: number;
    excludeIds?: string[];
}

// ===========================================
// SEARCH TYPES
// ===========================================
export interface SearchParams {
    query: string;
    type?: MediaType;
    page?: number;
    limit?: number;
}

export interface SearchResult {
    id: string;
    externalId: string;
    title: string;
    type: MediaType;
    imageUrl?: string;
    description?: string;
    releaseDate?: string;
    sourceApi: SourceApi;
}
