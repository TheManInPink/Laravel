import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface ALaUneItem {
    id: number;
    titre: string;
    description?: string;
    lien?: string;
    ordre: number;
}

interface HeaderProps {
    aLaUne?: ALaUneItem[];
}

export function Header({ aLaUne = [] }: HeaderProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (aLaUne.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % aLaUne.length);
        }, 5000); // Change toutes les 5 secondes

        return () => clearInterval(interval);
    }, [aLaUne.length]);

    const currentItem = aLaUne[currentIndex];

    return (
        <header className="bg-white shadow-md">
            {/* À la une - Défilement automatique */}
            {aLaUne.length > 0 && (
                <div className="bg-red-600 text-white py-2">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center gap-4">
                            <span className="font-bold whitespace-nowrap">À LA UNE :</span>
                            <div className="flex-1 overflow-hidden relative h-6">
                                <div
                                    className="absolute inset-0 flex items-center transition-transform duration-500"
                                    style={{
                                        transform: `translateX(-${currentIndex * 100}%)`,
                                    }}
                                >
                                    {aLaUne.map((item, index) => (
                                        <div
                                            key={item.id}
                                            className="min-w-full px-4 flex items-center"
                                        >
                                            {item.lien ? (
                                                <Link
                                                    href={item.lien}
                                                    className="hover:underline truncate"
                                                >
                                                    {item.titre}
                                                </Link>
                                            ) : (
                                                <span className="truncate">{item.titre}</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {aLaUne.length > 1 && (
                                <div className="flex gap-1">
                                    {aLaUne.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentIndex(index)}
                                            className={`w-2 h-2 rounded-full transition-colors ${
                                                index === currentIndex
                                                    ? 'bg-white'
                                                    : 'bg-white/50'
                                            }`}
                                            aria-label={`Aller à l'information ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation principale */}
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold text-red-600">
                        ORTM
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Accueil
                        </Link>
                        <Link
                            href="/journaux"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Journaux
                        </Link>
                        <Link
                            href="/actualites"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Actualités
                        </Link>
                        <Link
                            href="/emissions"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Émissions
                        </Link>
                        <Link
                            href="/regions"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Echos de nos régions
                        </Link>
                        <Link
                            href="/sport"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            Sport
                        </Link>
                        <span className="text-gray-300">|</span>
                        <Link
                            href="/direction"
                            className="text-gray-700 hover:text-red-600 transition-colors"
                        >
                            La Direction
                        </Link>
                    </div>

                    {/* Menu mobile */}
                    <button className="md:hidden text-gray-700">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </nav>
        </header>
    );
}
