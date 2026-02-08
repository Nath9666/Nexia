import { NavLink } from "react-router-dom";
import {
    Home,
    Search,
    Library,
    BarChart3,
    User,
    LogOut,
    Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

const navItems = [
    { to: "/", icon: Home, label: "Accueil" },
    { to: "/search", icon: Search, label: "Rechercher" },
    { to: "/library", icon: Library, label: "Bibliothèque" },
    { to: "/stats", icon: BarChart3, label: "Statistiques" },
    { to: "/profile", icon: User, label: "Profil" },
];

export default function Sidebar() {
    const { profile, logout } = useAuthStore();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-surface border-r border-surface-light flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-surface-light">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold gradient-text">
                            Nexia
                        </h1>
                        <p className="text-xs text-gray-500">
                            Track. Understand. Discover.
                        </p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                        isActive
                                            ? "bg-primary/20 text-primary"
                                            : "text-gray-400 hover:bg-surface-light hover:text-white"
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">
                                    {item.label}
                                </span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-surface-light">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-light">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        {profile?.avatarUrl ? (
                            <img
                                src={profile.avatarUrl}
                                alt={profile.username}
                                className="w-full h-full rounded-full object-cover"
                            />
                        ) : (
                            <span className="text-white font-bold">
                                {profile?.username?.charAt(0).toUpperCase() ||
                                    "U"}
                            </span>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                            {profile?.username || "Utilisateur"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                            {profile?.email}
                        </p>
                    </div>
                    <button
                        onClick={() => logout()}
                        className="p-2 text-gray-400 hover:text-error transition-colors"
                        title="Déconnexion"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </aside>
    );
}
