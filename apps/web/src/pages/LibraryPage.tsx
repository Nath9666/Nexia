import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Grid3X3, List, SortAsc } from "lucide-react";
import { useTrackingStore } from "@/store/trackingStore";
import { MEDIA_TYPES, TRACKING_STATUS } from "@/config/constants";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import MediaGrid from "@/components/MediaGrid";
import type { MediaType, TrackingStatus } from "@/types";

export default function LibraryPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [sortBy, setSortBy] = useState("recent");

    const {
        filteredItems,
        isLoading,
        statusFilter,
        typeFilter,
        setStatusFilter,
        setTypeFilter,
        fetchItems,
    } = useTrackingStore();

    useEffect(() => {
        fetchItems();
    }, [fetchItems]);

    // Sync URL params with filters
    useEffect(() => {
        const type = searchParams.get("type") as MediaType | null;
        const status = searchParams.get("status") as TrackingStatus | null;
        if (type) setTypeFilter(type);
        if (status) setStatusFilter(status);
    }, [searchParams, setTypeFilter, setStatusFilter]);

    const handleTypeChange = (type: string | null) => {
        setTypeFilter(type as MediaType | null);
        if (type) {
            searchParams.set("type", type);
        } else {
            searchParams.delete("type");
        }
        setSearchParams(searchParams);
    };

    const handleStatusChange = (status: string | null) => {
        setStatusFilter(status as TrackingStatus | null);
        if (status) {
            searchParams.set("status", status);
        } else {
            searchParams.delete("status");
        }
        setSearchParams(searchParams);
    };

    const typeOptions = MEDIA_TYPES.filter((t) => t.id !== "all").map((t) => ({
        value: t.id,
        label: t.label,
    }));

    const statusOptions = TRACKING_STATUS.map((s) => ({
        value: s.id,
        label: s.label,
    }));

    const sortOptions = [
        { value: "recent", label: "Plus récents" },
        { value: "title", label: "Titre A-Z" },
        { value: "rating", label: "Mieux notés" },
        { value: "progress", label: "Progression" },
    ];

    // Sort items
    const sortedItems = [...filteredItems].sort((a, b) => {
        switch (sortBy) {
            case "title":
                return a.media.title.localeCompare(b.media.title);
            case "rating":
                return (b.rating || 0) - (a.rating || 0);
            case "progress":
                return (b.progress || 0) - (a.progress || 0);
            default:
                return (
                    new Date(b.updatedAt).getTime() -
                    new Date(a.updatedAt).getTime()
                );
        }
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">
                        Ma Bibliothèque
                    </h1>
                    <p className="text-gray-400 mt-1">
                        {filteredItems.length} élément
                        {filteredItems.length > 1 ? "s" : ""} dans votre
                        collection
                    </p>
                </div>
            </div>

            {/* Filters */}
            <Card className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex items-center gap-2 text-gray-400">
                    <Filter className="w-5 h-5" />
                    <span className="text-sm font-medium">Filtres</span>
                </div>

                <div className="flex flex-wrap gap-3 flex-1">
                    <Select
                        options={typeOptions}
                        value={typeFilter}
                        onChange={handleTypeChange}
                        placeholder="Type de média"
                        className="w-40"
                    />

                    <Select
                        options={statusOptions}
                        value={statusFilter}
                        onChange={handleStatusChange}
                        placeholder="Statut"
                        className="w-40"
                    />

                    <Select
                        options={sortOptions}
                        value={sortBy}
                        onChange={(v) => setSortBy(v || "recent")}
                        placeholder="Trier par"
                        allowClear={false}
                        className="w-40"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded-lg transition-colors ${
                            viewMode === "grid"
                                ? "bg-primary text-white"
                                : "bg-surface-light text-gray-400 hover:text-white"
                        }`}
                    >
                        <Grid3X3 className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded-lg transition-colors ${
                            viewMode === "list"
                                ? "bg-primary text-white"
                                : "bg-surface-light text-gray-400 hover:text-white"
                        }`}
                    >
                        <List className="w-5 h-5" />
                    </button>
                </div>
            </Card>

            {/* Content */}
            {viewMode === "grid" ? (
                <MediaGrid
                    media={sortedItems.map((item) => item.media)}
                    isLoading={isLoading}
                    emptyMessage="Votre bibliothèque est vide. Commencez à ajouter des médias !"
                />
            ) : (
                <ListView items={sortedItems} isLoading={isLoading} />
            )}
        </div>
    );
}

function ListView({ items, isLoading }: { items: any[]; isLoading: boolean }) {
    if (isLoading) {
        return (
            <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="h-24 bg-surface rounded-xl animate-pulse"
                    />
                ))}
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <Card className="text-center py-12">
                <p className="text-gray-400">
                    Aucun élément dans cette catégorie
                </p>
            </Card>
        );
    }

    return (
        <div className="space-y-3">
            {items.map((item) => (
                <Card key={item.id} hover className="flex items-center gap-4">
                    <div className="w-16 h-20 rounded-lg overflow-hidden bg-surface-light flex-shrink-0">
                        {item.media.coverImage ? (
                            <img
                                src={item.media.coverImage}
                                alt={item.media.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl">
                                🎬
                            </div>
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white truncate">
                            {item.media.title}
                        </h3>
                        <p className="text-sm text-gray-400 capitalize">
                            {item.media.type}
                        </p>
                        {item.progress && (
                            <p className="text-sm text-gray-500 mt-1">
                                Progression: {item.progress}/
                                {item.media.episodeCount ||
                                    item.media.chapterCount ||
                                    "?"}
                            </p>
                        )}
                    </div>

                    <div className="text-right">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                item.status
                            )}`}
                        >
                            {getStatusLabel(item.status)}
                        </span>
                        {item.rating && (
                            <p className="text-sm text-yellow-400 mt-2">
                                ★ {item.rating}/5
                            </p>
                        )}
                    </div>
                </Card>
            ))}
        </div>
    );
}

function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        to_consume: "bg-blue-500/20 text-blue-400",
        in_progress: "bg-yellow-500/20 text-yellow-400",
        completed: "bg-green-500/20 text-green-400",
        dropped: "bg-red-500/20 text-red-400",
        on_hold: "bg-gray-500/20 text-gray-400",
    };
    return colors[status] || colors.to_consume;
}

function getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
        to_consume: "À voir",
        in_progress: "En cours",
        completed: "Terminé",
        dropped: "Abandonné",
        on_hold: "En pause",
    };
    return labels[status] || status;
}
