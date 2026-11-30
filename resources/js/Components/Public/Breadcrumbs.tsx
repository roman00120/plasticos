import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
    label: string;
    url?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export default function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className={`text-xs text-slate-500 py-3 ${className}`}>
            <ol className="flex items-center flex-wrap gap-1.5">
                <li>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1 hover:text-jalmex-700 transition-colors"
                        title="Inicio"
                    >
                        <Home className="w-3.5 h-3.5" />
                        <span className="sr-only">Inicio</span>
                    </Link>
                </li>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <li key={index} className="flex items-center gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            {item.url && !isLast ? (
                                <Link
                                    href={item.url}
                                    className="hover:text-jalmex-700 transition-colors font-medium truncate max-w-[200px]"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span className="text-slate-800 font-semibold truncate max-w-[220px]" aria-current="page">
                                    {item.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
