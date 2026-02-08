export default function LoadingScreen() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-surface rounded-full animate-spin border-t-primary mx-auto" />
                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-primary/30 mx-auto" />
                </div>
                <h1 className="mt-6 text-2xl font-bold gradient-text">Nexia</h1>
                <p className="mt-2 text-gray-400">Chargement...</p>
            </div>
        </div>
    );
}
