import { useState, useEffect } from "react";
import { Search, X, Clock, TrendingUp } from "lucide-react";
import { useSearchStore } from "@/store/searchStore";
import { MEDIA_TYPES } from "@/config/constants";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import MediaGrid from "@/components/MediaGrid";
import type { MediaType } from "@/types";

export default function SearchPage() {
    const {
        query,
        results,
        totalResults,
        selectedType,
        isLoading,
        recentSearches,
        setQuery,
        setSelectedType,
        search,
        loadMore,
        currentPage,
        totalPages,
    } = useSearchStore();

    const [inputValue, setInputValue] = useState(query);

    useEffect(() => {
        setInputValue(query);
    }, [query]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setQuery(inputValue);
        search(inputValue);
    };

    const handleQuickSearch = (searchQuery: string) => {
        setInputValue(searchQuery);
        setQuery(searchQuery);
        search(searchQuery);
    };

    const trendingSearches = [
        "Attack on Titan",
        "Breaking Bad",
        "One Piece",
        "The Last of Us",
        "Elden Ring",
    ];

    return (
        <div className="space-y-8">
            {/* Search Header */}
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Rechercher
                </h1>
                <p className="text-gray-400 mb-6">
                    Trouvez des films, séries, animés, mangas, livres et jeux
                </p>

                {/* Search Form */}
                <form onSubmit={handleSearch} className="relative">
                    <Input
                        type="text"
                        placeholder="Rechercher un titre..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        leftIcon={<Search className="w-5 h-5" />}
                        rightIcon={
                            inputValue && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setInputValue("");
                                        setQuery("");
                                    }}
                                    className="hover:text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )
                        }
                        className="pr-24"
                    />
                    <Button
                        type="submit"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2"
                    >
                        Rechercher
                    </Button>
                </form>
            </div>

            {/* Type Filters */}
            <div className="flex flex-wrap justify-center gap-2">
                {MEDIA_TYPES.map((type) => (
                    <button
                        key={type.id}
                        onClick={() =>
                            setSelectedType(
                                type.id === "all"
                                    ? null
                                    : (type.id as MediaType)
                            )
                        }
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                            (type.id === "all" && !selectedType) ||
                            selectedType === type.id
                                ? "bg-primary text-white"
                                : "bg-surface text-gray-400 hover:bg-surface-light hover:text-white"
                        }`}
                    >
                        {type.label}
                    </button>
                ))}
            </div>

            {/* Results or Empty State */}
            {results.length > 0 ? (
                <div className="space-y-6">
                    {/* Results count */}
                    <p className="text-gray-400">
                        {totalResults} résultat{totalResults > 1 ? "s" : ""}{" "}
                        pour "{query}"
                    </p>

                    {/* Results grid */}
                    <MediaGrid media={results} isLoading={isLoading} />

                    {/* Load more */}
                    {currentPage < totalPages && (
                        <div className="text-center">
                            <Button
                                variant="outline"
                                onClick={loadMore}
                                isLoading={isLoading}
                            >
                                Charger plus
                            </Button>
                        </div>
                    )}
                </div>
            ) : query ? (
                <MediaGrid
                    media={[]}
                    emptyMessage={`Aucun résultat pour "${query}"`}
                />
            ) : (
                <div className="space-y-8">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                        <section>
                            <div className="flex items-center gap-2 mb-4">
                                <Clock className="w-5 h-5 text-gray-500" />
                                <h2 className="text-lg font-semibold text-white">
                                    Recherches récentes
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {recentSearches.map((searchItem) => (
                                    <button
                                        key={searchItem}
                                        onClick={() =>
                                            handleQuickSearch(searchItem)
                                        }
                                        className="px-4 py-2 rounded-xl bg-surface text-gray-300 hover:bg-surface-light hover:text-white transition-colors"
                                    >
                                        {searchItem}
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Trending */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp className="w-5 h-5 text-primary" />
                            <h2 className="text-lg font-semibold text-white">
                                Tendances
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {trendingSearches.map((searchItem) => (
                                <button
                                    key={searchItem}
                                    onClick={() =>
                                        handleQuickSearch(searchItem)
                                    }
                                    className="px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                                >
                                    {searchItem}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
