import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    className?: string;
}

export default function Pagination({ links, className = '' }: PaginationProps) {
    if (links.length <= 3) return null;

    return (
        <nav aria-label="Navegación de páginas" className={`flex flex-wrap justify-center items-center gap-1.5 ${className}`}>
            {links.map((link, index) => {
                const lowerLabel = link.label.toLowerCase();
                const isPrevious =
                    lowerLabel.includes('previous') ||
                    lowerLabel.includes('&laquo;') ||
                    lowerLabel.includes('anterior');
                const isNext =
                    lowerLabel.includes('next') ||
                    lowerLabel.includes('&raquo;') ||
                    lowerLabel.includes('siguiente');

                let content: React.ReactNode = link.label;
                if (isPrevious) {
                    content = (
                        <span className="flex items-center gap-1">
                            <ChevronLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">Anterior</span>
                        </span>
                    );
                } else if (isNext) {
                    content = (
                        <span className="flex items-center gap-1">
                            <span className="hidden sm:inline">Siguiente</span>
                            <ChevronRight className="w-4 h-4" />
                        </span>
                    );
                }

                if (!link.url) {
                    return (
                        <span
                            key={index}
                            className="px-3 py-2 text-xs font-medium text-slate-400 bg-slate-100 rounded-lg cursor-not-allowed select-none"
                            dangerouslySetInnerHTML={typeof content === 'string' ? { __html: content } : undefined}
                        >
                            {typeof content !== 'string' ? content : null}
                        </span>
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                            link.active
                                ? 'bg-jalmex-700 text-white shadow-sm'
                                : 'text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-jalmex-700'
                        }`}
                        dangerouslySetInnerHTML={typeof content === 'string' ? { __html: content } : undefined}
                    >
                        {typeof content !== 'string' ? content : null}
                    </Link>
                );
            })}
        </nav>
    );
}
