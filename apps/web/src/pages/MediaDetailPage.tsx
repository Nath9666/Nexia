import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Star,
    Clock,
    Calendar,
    Play,
    Plus,
    Check,
    BookOpen,
    Gamepad2,
    Film,
    Tv,
    Sparkles,
    ExternalLink,
} from "lucide-react";
import { mediaApi, recommendationsApi } from "@/services/api";
import { useTrackingStore } from "@/store/trackingStore";
import type { Media, Recommendation, TrackingStatus } from "@/types";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import RatingStars from "@/components/RatingStars";
import ProgressBar from "@/components/ProgressBar";
import MediaCarousel from "@/components/MediaCarousel";
import Select from "@/components/ui/Select";

export default function MediaDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [media, setMedia] = useState<Media | null>(null);
    const [similar, setSimilar] = useState<Recommendation[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [userItem, setUserItem] = useState<any>(null);

    const { items, addItem, updateItem, rateItem, updateProgress } =
        useTrackingStore();

    useEffect(() => {
        if (id) {
            loadMedia(id);
        }
    }, [id]);

    useEffect(() => {
        // Check if media is in user's library
        const item = items.find((i) => i.mediaId === id || i.media.id === id);
        setUserItem(item);
    }, [items, id]);

    const loadMedia = async (mediaId: string) => {
        setIsLoading(true);
        try {
            const [mediaData, similarData] = await Promise.all([
                mediaApi.getById(mediaId),
                recommendationsApi.getSimilar(mediaId, 10),
            ]);
            setMedia(mediaData);
            setSimilar(similarData);
        } catch (error) {
            console.error("Failed to load media:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddToLibrary = async (status: TrackingStatus) => {
        if (!media) return;
        try {
            await addItem(media.id, status);
        } catch (error) {
            console.error("Failed to add to library:", error);
        }
    };

    const handleStatusChange = async (status: string | null) => {
        if (!userItem || !status) return;
        try {
            await updateItem(userItem.id, { status: status as TrackingStatus });
        } catch (error) {
            console.error("Failed to update status:", error);
        }
    };

    const handleRating = async (rating: number) => {
        if (!userItem) return;
        try {
            await rateItem(userItem.id, rating);
        } catch (error) {
            console.error("Failed to rate:", error);
        }
    };

    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (!media) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-400">Média non trouvé</p>
                <Button
                    variant="ghost"
                    className="mt-4"
                    onClick={() => navigate(-1)}
                >
                    Retour
                </Button>
            </div>
        );
    }

    const statusOptions = [
        { value: "to_consume", label: "À voir" },
        { value: "in_progress", label: "En cours" },
        { value: "completed", label: "Terminé" },
        { value: "on_hold", label: "En pause" },
        { value: "dropped", label: "Abandonné" },
    ];

    return (
        <div className="space-y-8">
            {/* Back button */}
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
            </button>

            {/* Hero Section */}
            <div className="relative rounded-2xl overflow-hidden">
                {/* Backdrop */}
                {media.backdropImage && (
                    <div className="absolute inset-0">
                        <img
                            src={media.backdropImage}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                    </div>
                )}

                <div className="relative flex flex-col md:flex-row gap-8 p-6 md:p-8">
                    {/* Poster */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex-shrink-0"
                    >
                        <div className="w-48 md:w-64 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl mx-auto md:mx-0">
                            {media.coverImage ? (
                                <img
                                    src={media.coverImage}
                                    alt={media.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-surface-light text-6xl">
                                    {getTypeEmoji(media.type)}
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex-1"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <Badge variant="primary">
                                {getTypeIcon(media.type)}
                                <span className="ml-1">
                                    {getTypeLabel(media.type)}
                                </span>
                            </Badge>
                            {media.rating && (
                                <Badge variant="warning">
                                    <Star className="w-3 h-3 fill-current mr-1" />
                                    {media.rating.toFixed(1)}
                                </Badge>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            {media.title}
                        </h1>

                        {media.originalTitle &&
                            media.originalTitle !== media.title && (
                                <p className="text-gray-400 mb-4">
                                    {media.originalTitle}
                                </p>
                            )}

                        {/* Meta info */}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
                            {media.releaseDate && (
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {new Date(media.releaseDate).getFullYear()}
                                </span>
                            )}
                            {media.duration && (
                                <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {formatDuration(media.duration)}
                                </span>
                            )}
                            {media.episodeCount && (
                                <span className="flex items-center gap-1">
                                    <Play className="w-4 h-4" />
                                    {media.episodeCount} épisodes
                                </span>
                            )}
                            {media.chapterCount && (
                                <span className="flex items-center gap-1">
                                    <BookOpen className="w-4 h-4" />
                                    {media.chapterCount} chapitres
                                </span>
                            )}
                        </div>

                        {/* Genres */}
                        {media.genres && media.genres.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {media.genres.map((genre) => (
                                    <Badge key={genre} variant="gray" size="sm">
                                        {genre}
                                    </Badge>
                                ))}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3">
                            {userItem ? (
                                <>
                                    <Select
                                        options={statusOptions}
                                        value={userItem.status}
                                        onChange={handleStatusChange}
                                        allowClear={false}
                                        className="w-40"
                                    />
                                    <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-xl">
                                        <span className="text-sm text-gray-400">
                                            Ma note:
                                        </span>
                                        <RatingStars
                                            rating={userItem.rating || 0}
                                            interactive
                                            onChange={handleRating}
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Button
                                        leftIcon={<Plus className="w-5 h-5" />}
                                        onClick={() =>
                                            handleAddToLibrary("to_consume")
                                        }
                                    >
                                        Ajouter à ma liste
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        leftIcon={<Play className="w-5 h-5" />}
                                        onClick={() =>
                                            handleAddToLibrary("in_progress")
                                        }
                                    >
                                        Commencer
                                    </Button>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* User Progress */}
            {userItem && userItem.status === "in_progress" && (
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Ma progression
                    </h3>
                    <ProgressBar
                        value={userItem.progress || 0}
                        max={media.episodeCount || media.chapterCount || 100}
                        label={
                            media.episodeCount
                                ? "Épisodes"
                                : media.chapterCount
                                ? "Chapitres"
                                : "Progression"
                        }
                    />
                    <div className="flex gap-2 mt-4">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                                updateProgress(
                                    userItem.id,
                                    (userItem.progress || 0) + 1
                                )
                            }
                        >
                            +1
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                                updateProgress(
                                    userItem.id,
                                    (userItem.progress || 0) + 5
                                )
                            }
                        >
                            +5
                        </Button>
                    </div>
                </Card>
            )}

            {/* Description */}
            {media.description && (
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Synopsis
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                        {media.description}
                    </p>
                </Card>
            )}

            {/* Tags */}
            {media.tags && media.tags.length > 0 && (
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {media.tags.map((tag) => (
                            <Badge key={tag.id} variant="primary" size="sm">
                                {tag.name}
                            </Badge>
                        ))}
                    </div>
                </Card>
            )}

            {/* Similar */}
            {similar.length > 0 && (
                <MediaCarousel
                    title="Titres similaires"
                    subtitle="Vous pourriez aussi aimer"
                    media={similar.map((r) => r.media)}
                />
            )}
        </div>
    );
}

function LoadingSkeleton() {
    return (
        <div className="space-y-8">
            <div className="h-8 w-24 bg-surface rounded animate-pulse" />
            <div className="flex flex-col md:flex-row gap-8 p-6 bg-surface rounded-2xl">
                <div className="w-48 md:w-64 aspect-[2/3] bg-surface-light rounded-xl animate-pulse mx-auto md:mx-0" />
                <div className="flex-1 space-y-4">
                    <div className="h-6 w-24 bg-surface-light rounded animate-pulse" />
                    <div className="h-10 w-3/4 bg-surface-light rounded animate-pulse" />
                    <div className="h-4 w-1/2 bg-surface-light rounded animate-pulse" />
                    <div className="flex gap-2">
                        <div className="h-10 w-32 bg-surface-light rounded-xl animate-pulse" />
                        <div className="h-10 w-32 bg-surface-light rounded-xl animate-pulse" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function getTypeLabel(type: string): string {
    const labels: Record<string, string> = {
        movie: "Film",
        series: "Série",
        anime: "Animé",
        manga: "Manga",
        manwha: "Manwha",
        book: "Livre",
        game: "Jeu",
    };
    return labels[type] || type;
}

function getTypeIcon(type: string): React.ReactNode {
    const icons: Record<string, React.ReactNode> = {
        movie: <Film className="w-4 h-4" />,
        series: <Tv className="w-4 h-4" />,
        anime: <Sparkles className="w-4 h-4" />,
        manga: <BookOpen className="w-4 h-4" />,
        book: <BookOpen className="w-4 h-4" />,
        game: <Gamepad2 className="w-4 h-4" />,
    };
    return icons[type] || <Film className="w-4 h-4" />;
}

function getTypeEmoji(type: string): string {
    const emojis: Record<string, string> = {
        movie: "🎬",
        series: "📺",
        anime: "✨",
        manga: "📖",
        book: "📚",
        game: "🎮",
    };
    return emojis[type] || "🎬";
}

function formatDuration(minutes: number): string {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h${mins}min` : `${hours}h`;
}
