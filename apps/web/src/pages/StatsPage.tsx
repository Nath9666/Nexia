import { useEffect } from "react";
import { motion } from "framer-motion";
import {
    BarChart3,
    Clock,
    Film,
    Tv,
    BookOpen,
    Gamepad2,
    Sparkles,
    TrendingUp,
    Calendar,
    Award,
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Area,
    AreaChart,
} from "recharts";
import { useTrackingStore } from "@/store/trackingStore";
import Card from "@/components/ui/Card";
import { COLORS } from "@/config/constants";

const CHART_COLORS = [
    "#6366f1",
    "#8b5cf6",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#3b82f6",
    "#ec4899",
];

export default function StatsPage() {
    const { stats, fetchStats, isLoading } = useTrackingStore();

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    if (isLoading || !stats) {
        return <LoadingSkeleton />;
    }

    // Prepare data for charts
    const typeData = Object.entries(stats.byType || {}).map(
        ([type, count]) => ({
            name: getTypeLabel(type),
            value: count,
            icon: getTypeIcon(type),
        })
    );

    const statusData = Object.entries(stats.byStatus || {}).map(
        ([status, count]) => ({
            name: getStatusLabel(status),
            value: count,
        })
    );

    const timeData = Object.entries(stats.timeByType || {}).map(
        ([type, minutes]) => ({
            name: getTypeLabel(type),
            hours: Math.round(minutes / 60),
        })
    );

    const monthlyData = stats.monthlyProgress || [];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Statistiques</h1>
                <p className="text-gray-400 mt-1">
                    Analysez vos habitudes de divertissement
                </p>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={<BarChart3 className="w-6 h-6" />}
                    label="Total médias"
                    value={stats.totalItems}
                    color="primary"
                />
                <StatCard
                    icon={<Clock className="w-6 h-6" />}
                    label="Temps total"
                    value={formatTime(stats.totalTimeSpent)}
                    subtitle="heures de divertissement"
                    color="secondary"
                />
                <StatCard
                    icon={<Award className="w-6 h-6" />}
                    label="Taux de completion"
                    value={`${stats.completionRate?.toFixed(0) || 0}%`}
                    color="success"
                />
                <StatCard
                    icon={<TrendingUp className="w-6 h-6" />}
                    label="Note moyenne"
                    value={stats.averageRating?.toFixed(1) || "-"}
                    subtitle="sur 5"
                    color="warning"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Media by Type */}
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-6">
                        Répartition par type
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={typeData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {typeData.map((_, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={
                                                CHART_COLORS[
                                                    index % CHART_COLORS.length
                                                ]
                                            }
                                        />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: COLORS.surface,
                                        border: `1px solid ${COLORS.surfaceLight}`,
                                        borderRadius: "12px",
                                        color: "white",
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mt-4">
                        {typeData.map((item, index) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-2"
                            >
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{
                                        backgroundColor:
                                            CHART_COLORS[
                                                index % CHART_COLORS.length
                                            ],
                                    }}
                                />
                                <span className="text-sm text-gray-400">
                                    {item.name} ({item.value})
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Status Distribution */}
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-6">
                        Statut de progression
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData} layout="vertical">
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke={COLORS.surfaceLight}
                                />
                                <XAxis type="number" stroke="#6b7280" />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    stroke="#6b7280"
                                    width={80}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: COLORS.surface,
                                        border: `1px solid ${COLORS.surfaceLight}`,
                                        borderRadius: "12px",
                                        color: "white",
                                    }}
                                />
                                <Bar
                                    dataKey="value"
                                    fill={COLORS.primary}
                                    radius={[0, 4, 4, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            {/* Time Spent */}
            <Card>
                <h3 className="text-lg font-semibold text-white mb-6">
                    Temps passé par catégorie
                </h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={timeData}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={COLORS.surfaceLight}
                            />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" unit="h" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: COLORS.surface,
                                    border: `1px solid ${COLORS.surfaceLight}`,
                                    borderRadius: "12px",
                                    color: "white",
                                }}
                                formatter={(value: number) => [
                                    `${value} heures`,
                                    "Temps",
                                ]}
                            />
                            <Bar
                                dataKey="hours"
                                fill="url(#colorGradient)"
                                radius={[4, 4, 0, 0]}
                            />
                            <defs>
                                <linearGradient
                                    id="colorGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor={COLORS.primary}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor={COLORS.secondary}
                                    />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* Monthly Progress */}
            {monthlyData.length > 0 && (
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-6">
                        Évolution mensuelle
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke={COLORS.surfaceLight}
                                />
                                <XAxis dataKey="month" stroke="#6b7280" />
                                <YAxis stroke="#6b7280" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: COLORS.surface,
                                        border: `1px solid ${COLORS.surfaceLight}`,
                                        borderRadius: "12px",
                                        color: "white",
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="completed"
                                    stackId="1"
                                    stroke={COLORS.success}
                                    fill={COLORS.success}
                                    fillOpacity={0.3}
                                    name="Terminés"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="added"
                                    stackId="2"
                                    stroke={COLORS.primary}
                                    fill={COLORS.primary}
                                    fillOpacity={0.3}
                                    name="Ajoutés"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            )}

            {/* Recent Activity */}
            {stats.recentActivity && stats.recentActivity.length > 0 && (
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-6">
                        Activité récente
                    </h3>
                    <div className="space-y-4">
                        {stats.recentActivity.slice(0, 10).map((activity) => (
                            <div
                                key={activity.id}
                                className="flex items-center gap-4 p-3 rounded-xl bg-surface-light/50"
                            >
                                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                                    {getTypeIcon(activity.mediaType)}
                                </div>
                                <div className="flex-1">
                                    <p className="text-white font-medium">
                                        {activity.mediaTitle}
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        {activity.action}
                                    </p>
                                </div>
                                <p className="text-sm text-gray-500">
                                    {formatDate(activity.date)}
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
}

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    subtitle?: string;
    color: "primary" | "secondary" | "success" | "warning";
}

function StatCard({ icon, label, value, subtitle, color }: StatCardProps) {
    const colorClasses = {
        primary: "text-primary bg-primary/20",
        secondary: "text-secondary bg-secondary/20",
        success: "text-success bg-success/20",
        warning: "text-warning bg-warning/20",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <Card className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
                    {icon}
                </div>
                <div>
                    <p className="text-sm text-gray-400">{label}</p>
                    <p className="text-2xl font-bold text-white">{value}</p>
                    {subtitle && (
                        <p className="text-xs text-gray-500">{subtitle}</p>
                    )}
                </div>
            </Card>
        </motion.div>
    );
}

function LoadingSkeleton() {
    return (
        <div className="space-y-8">
            <div className="h-10 w-48 bg-surface rounded animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="h-28 bg-surface rounded-xl animate-pulse"
                    />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-80 bg-surface rounded-xl animate-pulse" />
                <div className="h-80 bg-surface rounded-xl animate-pulse" />
            </div>
        </div>
    );
}

function getTypeLabel(type: string): string {
    const labels: Record<string, string> = {
        movie: "Films",
        series: "Séries",
        anime: "Animés",
        manga: "Mangas",
        manwha: "Manwhas",
        book: "Livres",
        game: "Jeux",
    };
    return labels[type] || type;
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

function getTypeIcon(type: string): React.ReactNode {
    const icons: Record<string, React.ReactNode> = {
        movie: <Film className="w-5 h-5" />,
        series: <Tv className="w-5 h-5" />,
        anime: <Sparkles className="w-5 h-5" />,
        manga: <BookOpen className="w-5 h-5" />,
        book: <BookOpen className="w-5 h-5" />,
        game: <Gamepad2 className="w-5 h-5" />,
    };
    return icons[type] || <Film className="w-5 h-5" />;
}

function formatTime(minutes: number): string {
    const hours = Math.round(minutes / 60);
    return `${hours}h`;
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
    });
}
