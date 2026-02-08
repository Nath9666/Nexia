import { useState } from "react";
import { motion } from "framer-motion";
import {
    User,
    Mail,
    Camera,
    Bell,
    Shield,
    Palette,
    LogOut,
    ChevronRight,
    Film,
    Tv,
    BookOpen,
    Gamepad2,
    Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const MEDIA_TYPE_OPTIONS = [
    { id: "movie", label: "Films", icon: Film },
    { id: "series", label: "Séries", icon: Tv },
    { id: "anime", label: "Animés", icon: Sparkles },
    { id: "manga", label: "Mangas", icon: BookOpen },
    { id: "book", label: "Livres", icon: BookOpen },
    { id: "game", label: "Jeux", icon: Gamepad2 },
];

export default function ProfilePage() {
    const { profile, updateProfile, logout } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [username, setUsername] = useState(profile?.username || "");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateProfile({ username });
            setIsEditing(false);
        } catch (error) {
            console.error("Failed to update profile:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-white">Profil</h1>
                <p className="text-gray-400 mt-1">
                    Gérez vos informations et préférences
                </p>
            </div>

            {/* Profile Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card className="relative overflow-hidden">
                    {/* Cover */}
                    <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-primary to-secondary" />

                    <div className="relative pt-12 pb-6 px-6">
                        {/* Avatar */}
                        <div className="relative inline-block">
                            <div className="w-24 h-24 rounded-2xl bg-surface border-4 border-surface overflow-hidden">
                                {profile?.avatarUrl ? (
                                    <img
                                        src={profile.avatarUrl}
                                        alt={profile.username}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-4xl font-bold text-white">
                                        {profile?.username
                                            ?.charAt(0)
                                            .toUpperCase() || "U"}
                                    </div>
                                )}
                            </div>
                            <button className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-surface-light hover:bg-primary transition-colors">
                                <Camera className="w-4 h-4 text-gray-400 hover:text-white" />
                            </button>
                        </div>

                        {/* Info */}
                        <div className="mt-4">
                            {isEditing ? (
                                <div className="flex items-end gap-4">
                                    <Input
                                        label="Nom d'utilisateur"
                                        value={username}
                                        onChange={(e) =>
                                            setUsername(e.target.value)
                                        }
                                        className="max-w-xs"
                                    />
                                    <div className="flex gap-2">
                                        <Button
                                            onClick={handleSave}
                                            isLoading={isSaving}
                                        >
                                            Enregistrer
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            onClick={() => setIsEditing(false)}
                                        >
                                            Annuler
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-2xl font-bold text-white">
                                            {profile?.username}
                                        </h2>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setIsEditing(true)}
                                        >
                                            Modifier
                                        </Button>
                                    </div>
                                    <p className="text-gray-400 mt-1">
                                        {profile?.email}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* Preferences */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Médias favoris
                    </h3>
                    <p className="text-sm text-gray-400 mb-4">
                        Sélectionnez vos types de médias préférés pour des
                        recommandations personnalisées
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {MEDIA_TYPE_OPTIONS.map((type) => {
                            const Icon = type.icon;
                            const isSelected =
                                profile?.preferences?.favoriteMediaTypes?.includes(
                                    type.id as any
                                );
                            return (
                                <button
                                    key={type.id}
                                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                                        isSelected
                                            ? "border-primary bg-primary/10 text-primary"
                                            : "border-surface-light bg-surface-light/50 text-gray-400 hover:border-gray-600"
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="font-medium">
                                        {type.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Card>
            </motion.div>

            {/* Settings */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Card padding="none">
                    <h3 className="text-lg font-semibold text-white p-6 pb-2">
                        Paramètres
                    </h3>

                    <SettingsItem
                        icon={<Bell className="w-5 h-5" />}
                        label="Notifications"
                        description="Recevoir des alertes pour les nouvelles sorties"
                        hasToggle
                    />

                    <SettingsItem
                        icon={<Palette className="w-5 h-5" />}
                        label="Apparence"
                        description="Thème sombre activé"
                    />

                    <SettingsItem
                        icon={<Shield className="w-5 h-5" />}
                        label="Confidentialité"
                        description="Gérer vos données personnelles"
                    />

                    <SettingsItem
                        icon={<Mail className="w-5 h-5" />}
                        label="Newsletter"
                        description="Recevoir des recommandations par email"
                        hasToggle
                    />
                </Card>
            </motion.div>

            {/* Account Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Informations du compte
                    </h3>
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between py-3 border-b border-surface-light">
                            <span className="text-gray-400">Email</span>
                            <span className="text-white">{profile?.email}</span>
                        </div>
                        <div className="flex justify-between py-3 border-b border-surface-light">
                            <span className="text-gray-400">Membre depuis</span>
                            <span className="text-white">
                                {profile?.createdAt
                                    ? new Date(
                                          profile.createdAt
                                      ).toLocaleDateString("fr-FR", {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                      })
                                    : "-"}
                            </span>
                        </div>
                        <div className="flex justify-between py-3">
                            <span className="text-gray-400">
                                ID utilisateur
                            </span>
                            <span className="text-gray-500 font-mono text-xs">
                                {profile?.id?.slice(0, 8)}...
                            </span>
                        </div>
                    </div>
                </Card>
            </motion.div>

            {/* Logout */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <Button
                    variant="danger"
                    className="w-full"
                    leftIcon={<LogOut className="w-5 h-5" />}
                    onClick={() => logout()}
                >
                    Se déconnecter
                </Button>
            </motion.div>
        </div>
    );
}

interface SettingsItemProps {
    icon: React.ReactNode;
    label: string;
    description: string;
    hasToggle?: boolean;
}

function SettingsItem({
    icon,
    label,
    description,
    hasToggle,
}: SettingsItemProps) {
    const [enabled, setEnabled] = useState(false);

    return (
        <div className="flex items-center gap-4 px-6 py-4 border-b border-surface-light last:border-0 hover:bg-surface-light/30 transition-colors">
            <div className="p-2 rounded-lg bg-surface-light text-gray-400">
                {icon}
            </div>
            <div className="flex-1">
                <p className="font-medium text-white">{label}</p>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
            {hasToggle ? (
                <button
                    onClick={() => setEnabled(!enabled)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                        enabled ? "bg-primary" : "bg-surface-light"
                    }`}
                >
                    <div
                        className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                            enabled ? "translate-x-6" : "translate-x-0.5"
                        }`}
                    />
                </button>
            ) : (
                <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
        </div>
    );
}
