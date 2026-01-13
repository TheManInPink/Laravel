import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Sport {
    id: number;
    titre: string;
    slug: string;
    contenu: string;
    type: 'article' | 'emission';
    categorie?: string;
    date: string;
    image_url?: string;
    video_url?: string;
}

interface SportProps {
    sports: {
        data: Sport[];
        links: any;
        meta: any;
    };
    categories: string[];
    filters: {
        type?: string;
        categorie?: string;
    };
}

export default function SportIndex({ sports, categories, filters }: SportProps) {
    const [selectedType, setSelectedType] = useState(filters.type || '');
    const [selectedCategorie, setSelectedCategorie] = useState(filters.categorie || '');

    const handleFilterChange = (type: string, categorie: string) => {
        setSelectedType(type);
        setSelectedCategorie(categorie);
        router.get(
            '/sport',
            { type: type || null, categorie: categorie || null },
            { preserveState: true },
        );
    };

    return (
        <FrontendLayout title="Sport">
            <Head title="Sport - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Sport</h1>

                {/* Filtres */}
                <div className="mb-8 space-y-4">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Type</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleFilterChange('', selectedCategorie)}
                                className={`px-4 py-2 rounded ${
                                    !selectedType
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                Tous
                            </button>
                            <button
                                onClick={() => handleFilterChange('article', selectedCategorie)}
                                className={`px-4 py-2 rounded ${
                                    selectedType === 'article'
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                Articles
                            </button>
                            <button
                                onClick={() => handleFilterChange('emission', selectedCategorie)}
                                className={`px-4 py-2 rounded ${
                                    selectedType === 'emission'
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                Émissions
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2">Catégorie</label>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => handleFilterChange(selectedType, '')}
                                className={`px-4 py-2 rounded ${
                                    !selectedCategorie
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                Toutes
                            </button>
                            {categories.map((categorie) => (
                                <button
                                    key={categorie}
                                    onClick={() => handleFilterChange(selectedType, categorie)}
                                    className={`px-4 py-2 rounded ${
                                        selectedCategorie === categorie
                                            ? 'bg-red-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                                >
                                    {categorie}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Liste des sports */}
                {sports.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sports.data.map((sport) => (
                            <Link
                                key={sport.id}
                                href={`/sport/${sport.slug}`}
                                className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                {sport.image_url && (
                                    <img
                                        src={sport.image_url}
                                        alt={sport.titre}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <div className="p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                            {sport.type === 'article' ? 'Article' : 'Émission'}
                                        </span>
                                        {sport.categorie && (
                                            <span className="text-xs text-gray-600">{sport.categorie}</span>
                                        )}
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{sport.titre}</h3>
                                    <p className="text-xs text-gray-400">
                                        {new Date(sport.date).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun contenu sportif disponible.</p>
                    </div>
                )}

                {/* Pagination */}
                {sports.links && sports.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {sports.links.map((link: any, index: number) => (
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
