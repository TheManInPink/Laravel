import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Category {
    id: number;
    nom: string;
    slug: string;
}

interface Article {
    id: number;
    titre: string;
    slug: string;
    resume?: string;
    image_url?: string;
    published_at: string;
    category?: Category;
    region?: { nom: string };
}

interface ActualitesProps {
    actualites: {
        data: Article[];
        links: any;
        meta: any;
    };
    categories: Category[];
    currentCategory?: string;
}

export default function ActualitesIndex({ actualites, categories, currentCategory }: ActualitesProps) {
    const [selectedCategory, setSelectedCategory] = useState(currentCategory || '');

    const handleCategoryChange = (categorySlug: string) => {
        setSelectedCategory(categorySlug);
        router.get('/actualites', { categorie: categorySlug || null }, { preserveState: true });
    };

    return (
        <FrontendLayout title="Actualités">
            <Head title="Actualités - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Actualités</h1>

                {/* Filtres par catégorie */}
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => handleCategoryChange('')}
                            className={`px-4 py-2 rounded ${
                                !selectedCategory
                                    ? 'bg-red-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                        >
                            Toutes
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => handleCategoryChange(category.slug)}
                                className={`px-4 py-2 rounded ${
                                    selectedCategory === category.slug
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                {category.nom}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Liste des actualités */}
                {actualites.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {actualites.data.map((article) => (
                            <Link
                                key={article.id}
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
                                        <p className="text-gray-600 text-sm line-clamp-3 mb-2">
                                            {article.resume}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-400">
                                        {new Date(article.published_at).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucune actualité disponible.</p>
                    </div>
                )}

                {/* Pagination */}
                {actualites.links && actualites.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {actualites.links.map((link: any, index: number) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded ${
                                    link.active
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}
