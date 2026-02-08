import { Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export default function AuthLayout() {
    const { user } = useAuthStore();

    // Si l'utilisateur est connecté, rediriger vers l'accueil
    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-background flex">
            {/* Left side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/20 via-background to-secondary/20 flex-col justify-center items-center p-12">
                <div className="max-w-md text-center">
                    <h1 className="text-5xl font-bold gradient-text mb-4">
                        Nexia
                    </h1>
                    <p className="text-xl text-gray-400 mb-8">
                        Track. Understand. Discover.
                    </p>
                    <div className="space-y-4 text-left">
                        <Feature
                            icon="📚"
                            title="Centralisez vos médias"
                            description="Films, séries, animés, mangas, livres, jeux... Tout au même endroit."
                        />
                        <Feature
                            icon="📊"
                            title="Analysez votre temps"
                            description="Visualisez combien de temps vous consacrez à vos divertissements."
                        />
                        <Feature
                            icon="🎯"
                            title="Découvrez"
                            description="Recevez des recommandations personnalisées cross-média."
                        />
                    </div>
                </div>
            </div>

            {/* Right side - Auth forms */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

function Feature({
    icon,
    title,
    description,
}: {
    icon: string;
    title: string;
    description: string;
}) {
    return (
        <div className="flex items-start gap-4 p-4 rounded-lg bg-surface/50">
            <span className="text-2xl">{icon}</span>
            <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
            </div>
        </div>
    );
}
