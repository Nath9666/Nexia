export const API_URL =
    process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export const MEDIA_TYPES = {
    BOOK: "book",
    ANIME: "anime",
    MANGA: "manga",
    MANWHA: "manwha",
    MOVIE: "movie",
    SERIE: "serie",
    GAME: "game",
} as const;

export const TRACKING_STATUS = {
    PLANNED: "planned",
    ONGOING: "ongoing",
    COMPLETED: "completed",
    DROPPED: "dropped",
} as const;

export const COLORS = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    background: "#0f0f23",
    surface: "#1a1a2e",
    surfaceLight: "#252542",
    text: "#ffffff",
    textSecondary: "#a1a1aa",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
};

export const MEDIA_TYPE_COLORS: Record<string, string> = {
    book: "#f59e0b",
    anime: "#ef4444",
    manga: "#ec4899",
    manwha: "#8b5cf6",
    movie: "#3b82f6",
    serie: "#22c55e",
    game: "#06b6d4",
};

export const MEDIA_TYPE_ICONS: Record<string, string> = {
    book: "book",
    anime: "play-circle",
    manga: "book-open",
    manwha: "book-open",
    movie: "film",
    serie: "tv",
    game: "gamepad-variant",
};
