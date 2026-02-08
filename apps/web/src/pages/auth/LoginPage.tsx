import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Chrome } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login, loginWithGoogle, isLoading } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            await login(email, password);
        } catch (err: any) {
            setError(getErrorMessage(err.code));
        }
    };

    const handleGoogleLogin = async () => {
        setError("");
        try {
            await loginWithGoogle();
        } catch (err: any) {
            setError(getErrorMessage(err.code));
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center lg:text-left">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Bon retour !
                </h1>
                <p className="text-gray-400">
                    Connectez-vous pour accéder à votre collection
                </p>
            </div>

            {/* Google Login */}
            <Button
                variant="secondary"
                className="w-full"
                onClick={handleGoogleLogin}
                isLoading={isLoading}
                leftIcon={<Chrome className="w-5 h-5" />}
            >
                Continuer avec Google
            </Button>

            {/* Divider */}
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-surface-light" />
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-background text-gray-500">ou</span>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                    <div className="p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm">
                        {error}
                    </div>
                )}

                <Input
                    type="email"
                    label="Email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    leftIcon={<Mail className="w-5 h-5" />}
                    required
                />

                <Input
                    type="password"
                    label="Mot de passe"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    leftIcon={<Lock className="w-5 h-5" />}
                    required
                />

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-surface-light bg-surface text-primary focus:ring-primary focus:ring-offset-0"
                        />
                        <span className="text-sm text-gray-400">
                            Se souvenir de moi
                        </span>
                    </label>
                    <a
                        href="#"
                        className="text-sm text-primary hover:underline"
                    >
                        Mot de passe oublié ?
                    </a>
                </div>

                <Button type="submit" className="w-full" isLoading={isLoading}>
                    Se connecter
                </Button>
            </form>

            {/* Register link */}
            <p className="text-center text-gray-400">
                Pas encore de compte ?{" "}
                <Link
                    to="/register"
                    className="text-primary hover:underline font-medium"
                >
                    Créer un compte
                </Link>
            </p>
        </div>
    );
}

function getErrorMessage(code: string): string {
    const messages: Record<string, string> = {
        "auth/user-not-found": "Aucun compte associé à cet email",
        "auth/wrong-password": "Mot de passe incorrect",
        "auth/invalid-email": "Adresse email invalide",
        "auth/too-many-requests": "Trop de tentatives, réessayez plus tard",
        "auth/network-request-failed": "Erreur de connexion réseau",
    };
    return messages[code] || "Une erreur est survenue";
}
