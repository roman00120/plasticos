import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';

interface CatalogSearchProps {
    initialValue?: string;
    placeholder?: string;
    className?: string;
}

export default function CatalogSearch({
    initialValue = '',
    placeholder = 'Buscar envases, tapas, bombas, frascos...',
    className = '',
}: CatalogSearchProps) {
    const [query, setQuery] = useState<string>(initialValue);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/catalogo',
            { search: query },
            { preserveState: true, replace: true }
        );
    };

    const handleClear = () => {
        setQuery('');
        router.get(
            '/catalogo',
            { search: '' },
            { preserveState: true, replace: true }
        );
    };

    return (
        <form onSubmit={handleSearch} className={`relative flex items-center w-full ${className}`}>
            <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Search className="w-4 h-4" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-jalmex-700 focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-xs"
                />
                {query && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                        title="Borrar búsqueda"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>
            <button
                type="submit"
                className="ml-2 px-4 py-2.5 rounded-xl bg-accent-600 text-white font-semibold text-xs sm:text-sm hover:bg-accent-700 transition-colors shrink-0 shadow-xs"
            >
                Buscar
            </button>
        </form>
    );
}
