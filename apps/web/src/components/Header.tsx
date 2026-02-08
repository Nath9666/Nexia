import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, Command } from "lucide-react";
import { useSearchStore } from "@/store/searchStore";

export default function Header() {
    const navigate = useNavigate();
    const [searchInput, setSearchInput] = useState("");
    const { setQuery, search } = useSearchStore();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchInput.trim()) {
            setQuery(searchInput);
            search(searchInput);
            navigate("/search");
        }
    };

    return (
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-surface-light px-6 py-4">
            <div className="flex items-center justify-between gap-4">
                {/* Search bar */}
                <form onSubmit={handleSearch} className="flex-1 max-w-xl">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Rechercher un film, série, animé, manga..."
                            className="w-full pl-12 pr-16 py-3 bg-surface rounded-xl border border-surface-light focus:border-primary focus:ring-1 focus:ring-primary text-white placeholder-gray-500 transition-all"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-md bg-surface-light text-xs text-gray-500">
                            <Command className="w-3 h-3" />
                            <span>K</span>
                        </div>
                    </div>
                </form>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <button className="relative p-3 rounded-xl bg-surface hover:bg-surface-light transition-colors">
                        <Bell className="w-5 h-5 text-gray-400" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                    </button>
                </div>
            </div>
        </header>
    );
}
