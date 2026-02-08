import { Link } from "react-router-dom";
import { Star, Play, BookOpen, Gamepad2 } from "lucide-react";
import type { Media } from "@/types";

interface MediaCardProps {
    media: Media;
    size?: "small" | "medium" | "large";
    showType?: boolean;
}

const typeIcons: Record<string, React.ReactNode> = {
    movie: <Play className="w-3 h-3" />,
    series: <Play className="w-3 h-3" />,
    anime: <Play className="w-3 h-3" />,
    manga: <BookOpen className="w-3 h-3" />,
    manwha: <BookOpen className="w-3 h-3" />,
    book: <BookOpen className="w-3 h-3" />,
    game: <Gamepad2 className="w-3 h-3" />,
};

const typeLabels: Record<string, string> = {
    movie: "Film",
    series: "Série",
    anime: "Animé",
    manga: "Manga",
    manwha: "Manwha",
    book: "Livre",
    game: "Jeu",
};

export default function MediaCard({
    media,
    size = "medium",
    showType = true,
}: MediaCardProps) {
    const sizeClasses = {
        small: "w-32",
        medium: "w-44",
        large: "w-56",
    };

    return (
        <Link
            to={`/media/${media.id}`}
            className={`${sizeClasses[size]} group card-hover`}
        >
            {/* Image */}
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-surface">
                {media.coverImage ? (
                    <img
                        src={media.coverImage}
                        alt={media.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-light">
                        <span className="text-4xl text-gray-600">🎬</span>
                    </div>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Type badge */}
                {showType && (
                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-xs text-white">
                        {typeIcons[media.type]}
                        <span>{typeLabels[media.type]}</span>
                    </div>
                )}

                {/* Rating */}
                {media.rating && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-xs text-yellow-400">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{media.rating.toFixed(1)}</span>
                    </div>
                )}

                {/* Hover info */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    {media.genres && media.genres.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                            {media.genres.slice(0, 3).map((genre) => (
                                <span
                                    key={genre}
                                    className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs"
                                >
                                    {genre}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Info */}
            <div className="mt-3 px-1">
                <h3 className="font-semibold text-white truncate group-hover:text-primary transition-colors">
                    {media.title}
                </h3>
                {media.releaseDate && (
                    <p className="text-sm text-gray-500 mt-1">
                        {new Date(media.releaseDate).getFullYear()}
                    </p>
                )}
            </div>
        </Link>
    );
}
