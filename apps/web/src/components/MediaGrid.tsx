import { motion } from "framer-motion";
import type { Media } from "@/types";
import MediaCard from "./MediaCard";

interface MediaGridProps {
    media: Media[];
    isLoading?: boolean;
    emptyMessage?: string;
}

export default function MediaGrid({
    media,
    isLoading,
    emptyMessage = "Aucun résultat trouvé",
}: MediaGridProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                        <div className="aspect-[2/3] bg-surface rounded-xl" />
                        <div className="mt-3 h-4 bg-surface rounded w-3/4" />
                        <div className="mt-2 h-3 bg-surface rounded w-1/2" />
                    </div>
                ))}
            </div>
        );
    }

    if (media.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 rounded-full bg-surface flex items-center justify-center mb-4">
                    <span className="text-4xl">🔍</span>
                </div>
                <p className="text-gray-400">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {media.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <MediaCard media={item} />
                </motion.div>
            ))}
        </div>
    );
}
