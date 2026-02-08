export const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const MEDIA_TYPES = [
    { id: "all", label: "Tout", icon: "LayoutGrid" },
    { id: "movie", label: "Films", icon: "Film" },
    { id: "series", label: "Séries", icon: "Tv" },
    { id: "anime", label: "Animés", icon: "Sparkles" },
    { id: "manga", label: "Mangas", icon: "BookOpen" },
    { id: "manwha", label: "Manwhas", icon: "BookText" },
    { id: "book", label: "Livres", icon: "Book" },
    { id: "game", label: "Jeux", icon: "Gamepad2" },
] as const;

export const TRACKING_STATUS = [
    { id: "to_consume", label: "À voir", color: "bg-blue-500" },
    { id: "in_progress", label: "En cours", color: "bg-yellow-500" },
    { id: "completed", label: "Terminé", color: "bg-green-500" },
    { id: "dropped", label: "Abandonné", color: "bg-red-500" },
    { id: "on_hold", label: "En pause", color: "bg-gray-500" },
] as const;

export const COLORS = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    background: "#0f0f23",
    surface: "#1a1a2e",
    surfaceLight: "#252542",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
};
