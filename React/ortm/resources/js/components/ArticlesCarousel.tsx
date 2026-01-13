import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface Article {
    id: number;
    titre: string;
    slug: string;
    resume?: string;
    image_url?: string;
    published_at: string;
    category?: { nom: string; slug: string };
}

interface ArticlesCarouselProps {
    articles: Article[];
    title?: string;
    autoScroll?: boolean;
    scrollInterval?: number;
}

export function ArticlesCarousel({
    articles,
    title = 'Derniers Articles',
    autoScroll = true,
    scrollInterval = 5000,
}: ArticlesCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!autoScroll || articles.length <= 1 || isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % articles.length);
        }, scrollInterval);

        return () => clearInterval(interval);
    }, [articles.length, autoScroll, scrollInterval, isPaused]);

    if (articles.length === 0) {
        return null;
    }

    return (
        <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-red-600">{title}</h2>
                <div className="flex items-center gap-2">
                    {articles.length > 1 && (
                        <>
                            <button
                                onClick={() => setIsPaused(!isPaused)}
                                className="text-gray-600 hover:text-red-600 transition-colors"
                                aria-label={isPaused ? 'Reprendre le défilement' : 'Pause'}
                            >
                                {isPaused ? (
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M5.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75A.75.75 0 007.25 3h-1.5zM12.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75a.75.75 0 00-.75-.75h-1.5z" />
                                    </svg>
                                )}
                            </button>
                            <div className="flex gap-1">
                                {articles.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setCurrentIndex(index);
                                            setIsPaused(true);
                                        }}
                                        className={`w-2 h-2 rounded-full transition-colors ${
                                            index === currentIndex
                                                ? 'bg-red-600'
                                                : 'bg-gray-300'
                                        }`}
                                        aria-label={`Aller à l'article ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                    <Link
                        href="/actualites"
                        className="text-red-600 hover:underline font-semibold"
                    >
                        Voir tout →
                    </Link>
                </div>
            </div>

            <div className="relative overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{
                        transform: `translateX(-${currentIndex * 100}%)`,
                    }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {articles.map((article) => (
                        <div
                            key={article.id}
                            className="min-w-full px-2"
                        >
                            <Link
                                href={`/actualites/${article.slug}`}
                                className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                {article.image_url && (
                                    <img
                                        src={article.image_url}
                                        alt={article.titre}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <div className="p-4">
                                    {article.category && (
                                        <span className="text-xs text-red-600 font-semibold">
                                            {article.category.nom}
                                        </span>
                                    )}
                                    <h3 className="text-lg font-bold mt-2 mb-2 line-clamp-2">
                                        {article.titre}
                                    </h3>
                                    {article.resume && (
                                        <p className="text-gray-600 text-sm line-clamp-3">
                                            {article.resume}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-400 mt-2">
                                        {new Date(article.published_at).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
