import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, Chrome } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const { register, loginWithGoogle, isLoading } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        if (password.length < 6) {
            setError("Le mot de passe doit contenir au moins 6 caractères");
            return;
        }

        try {
            await register(email, password, username);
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
                    Créer un compte
                </h1>
                <p className="text-gray-400">
                    Rejoignez Nexia et commencez à tracker vos divertissements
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
                    type="text"
                    label="Nom d'utilisateur"
                    placeholder="votre_pseudo"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    leftIcon={<User className="w-5 h-5" />}
                    required
                />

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

                <Input
                    type="password"
                    label="Confirmer le mot de passe"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    leftIcon={<Lock className="w-5 h-5" />}
                    required
                />

                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        required
                        className="mt-1 w-4 h-4 rounded border-surface-light bg-surface text-primary focus:ring-primary focus:ring-offset-0"
                    />
                    <span className="text-sm text-gray-400">
                        J'accepte les{" "}
                        <a href="#" className="text-primary hover:underline">
                            conditions d'utilisation
                        </a>{" "}
                        et la{" "}
                        <a href="#" className="text-primary hover:underline">
                            politique de confidentialité
                        </a>
                    </span>
                </label>

                <Button type="submit" className="w-full" isLoading={isLoading}>
                    Créer mon compte
                </Button>
            </form>

            {/* Login link */}
            <p className="text-center text-gray-400">
                Déjà un compte ?{" "}
                <Link
                    to="/login"
                    className="text-primary hover:underline font-medium"
                >
                    Se connecter
                </Link>
            </p>
        </div>
    );
}

function getErrorMessage(code: string): string {
    const messages: Record<string, string> = {
        "auth/email-already-in-use": "Cet email est déjà utilisé",
        "auth/invalid-email": "Adresse email invalide",
        "auth/weak-password": "Mot de passe trop faible",
        "auth/network-request-failed": "Erreur de connexion réseau",
    };
    return messages[code] || "Une erreur est survenue";
}
