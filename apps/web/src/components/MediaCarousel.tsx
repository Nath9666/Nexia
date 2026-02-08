import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Media } from "@/types";
import MediaCard from "./MediaCard";

interface MediaCarouselProps {
    title: string;
    subtitle?: string;
    media: Media[];
    isLoading?: boolean;
}

export default function MediaCarousel({
    title,
    subtitle,
    media,
    isLoading,
}: MediaCarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 300;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-4">
                <div className="h-7 w-48 bg-surface rounded animate-pulse" />
                <div className="flex gap-4 overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 w-44 animate-pulse"
                        >
                            <div className="aspect-[2/3] bg-surface rounded-xl" />
                            <div className="mt-3 h-4 bg-surface rounded w-3/4" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (media.length === 0) return null;

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white">{title}</h2>
                    {subtitle && (
                        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
                    )}
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll("left")}
                        className="p-2 rounded-lg bg-surface hover:bg-surface-light transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-400" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="p-2 rounded-lg bg-surface hover:bg-surface-light transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
            </div>

            {/* Carousel */}
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-2 px-2"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {media.map((item) => (
                    <div key={item.id} className="flex-shrink-0">
                        <MediaCard media={item} />
                    </div>
                ))}
            </div>
        </div>
    );
}
