import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    TrendingUp,
    Clock,
    Film,
    Tv,
    BookOpen,
    Gamepad2,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import { useTrackingStore } from "@/store/trackingStore";
import { useAuthStore } from "@/store/authStore";
import Card from "@/components/ui/Card";
import MediaCarousel from "@/components/MediaCarousel";
import ProgressBar from "@/components/ProgressBar";

export default function HomePage() {
    const { profile } = useAuthStore();
    const {
        items,
        stats,
        recommendations,
        fetchItems,
        fetchStats,
        fetchRecommendations,
    } = useTrackingStore();

    useEffect(() => {
        fetchItems();
        fetchStats();
        fetchRecommendations();
    }, [fetchItems, fetchStats, fetchRecommendations]);

    const inProgressItems = items
        .filter((item) => item.status === "in_progress")
        .slice(0, 10);
    const recentItems = items.slice(0, 10);

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-surface to-secondary/20 p-8"
            >
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Bonjour, {profile?.username || "Explorateur"} 👋
                    </h1>
                    <p className="text-gray-400 max-w-lg">
                        Bienvenue sur Nexia. Voici un aperçu de votre activité
                        de divertissement.
                    </p>
                </div>
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute -right-5 -bottom-5 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            </motion.section>

            {/* Quick Stats */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={<TrendingUp className="w-6 h-6" />}
                    label="Total médias"
                    value={stats?.totalItems || 0}
                    trend="+12% ce mois"
                    color="primary"
                />
                <StatCard
                    icon={<Clock className="w-6 h-6" />}
                    label="Temps total"
                    value={formatTime(stats?.totalTimeSpent || 0)}
                    trend="Cette semaine"
                    color="secondary"
                />
                <StatCard
                    icon={<Sparkles className="w-6 h-6" />}
                    label="En cours"
                    value={stats?.byStatus?.in_progress || 0}
                    trend="médias"
                    color="warning"
                />
                <StatCard
                    icon={<Film className="w-6 h-6" />}
                    label="Terminés"
                    value={stats?.byStatus?.completed || 0}
                    trend={`${
                        stats?.completionRate?.toFixed(0) || 0
                    }% de completion`}
                    color="success"
                />
            </section>

            {/* Continue Watching */}
            {inProgressItems.length > 0 && (
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-white">
                            Continuer
                        </h2>
                        <Link
                            to="/library?status=in_progress"
                            className="flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                            Voir tout <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {inProgressItems.slice(0, 3).map((item) => (
                            <ContinueCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            )}

            {/* Recommendations */}
            {recommendations.length > 0 && (
                <MediaCarousel
                    title="Recommandations pour vous"
                    subtitle="Basées sur vos goûts et votre historique"
                    media={recommendations.map((r) => r.media)}
                />
            )}

            {/* Recent Activity */}
            {recentItems.length > 0 && (
                <MediaCarousel
                    title="Récemment ajoutés"
                    subtitle="Votre bibliothèque grandit"
                    media={recentItems.map((i) => i.media)}
                />
            )}

            {/* Media by Type */}
            <section>
                <h2 className="text-xl font-bold text-white mb-4">
                    Explorer par catégorie
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    <CategoryCard
                        icon={<Film />}
                        label="Films"
                        count={stats?.byType?.movie || 0}
                        to="/library?type=movie"
                    />
                    <CategoryCard
                        icon={<Tv />}
                        label="Séries"
                        count={stats?.byType?.series || 0}
                        to="/library?type=series"
                    />
                    <CategoryCard
                        icon={<Sparkles />}
                        label="Animés"
                        count={stats?.byType?.anime || 0}
                        to="/library?type=anime"
                    />
                    <CategoryCard
                        icon={<BookOpen />}
                        label="Mangas"
                        count={stats?.byType?.manga || 0}
                        to="/library?type=manga"
                    />
                    <CategoryCard
                        icon={<BookOpen />}
                        label="Livres"
                        count={stats?.byType?.book || 0}
                        to="/library?type=book"
                    />
                    <CategoryCard
                        icon={<Gamepad2 />}
                        label="Jeux"
                        count={stats?.byType?.game || 0}
                        to="/library?type=game"
                    />
                </div>
            </section>
        </div>
    );
}

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    trend: string;
    color: "primary" | "secondary" | "success" | "warning";
}

function StatCard({ icon, label, value, trend, color }: StatCardProps) {
    const colorClasses = {
        primary: "text-primary bg-primary/20",
        secondary: "text-secondary bg-secondary/20",
        success: "text-success bg-success/20",
        warning: "text-warning bg-warning/20",
    };

    return (
        <Card className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-400">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-gray-500">{trend}</p>
            </div>
        </Card>
    );
}

function ContinueCard({ item }: { item: any }) {
    const progress = item.progress || 0;
    const max = item.media.episodeCount || item.media.chapterCount || 100;

    return (
        <Link to={`/media/${item.media.id}`}>
            <Card hover className="flex gap-4">
                <div className="w-20 h-28 rounded-lg overflow-hidden bg-surface-light flex-shrink-0">
                    {item.media.coverImage ? (
                        <img
                            src={item.media.coverImage}
                            alt={item.media.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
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
                    <div className="mt-3">
                        <ProgressBar value={progress} max={max} size="sm" />
                    </div>
                </div>
            </Card>
        </Link>
    );
}

function CategoryCard({
    icon,
    label,
    count,
    to,
}: {
    icon: React.ReactNode;
    label: string;
    count: number;
    to: string;
}) {
    return (
        <Link to={to}>
            <Card hover className="text-center py-6">
                <div className="inline-flex p-3 rounded-xl bg-surface-light text-primary mb-3">
                    {icon}
                </div>
                <p className="font-medium text-white">{label}</p>
                <p className="text-sm text-gray-500">{count} éléments</p>
            </Card>
        </Link>
    );
}

function formatTime(minutes: number): string {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}j`;
}
