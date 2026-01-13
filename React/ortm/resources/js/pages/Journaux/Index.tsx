import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface JournalTelevise {
    id: number;
    nom: string;
    slug: string;
    chaine: string;
    heure_diffusion: string;
    date_diffusion: string;
    description?: string;
    video_url?: string;
}

interface JournauxProps {
    journaux: {
        data: JournalTelevise[];
        links: any;
        meta: any;
    };
    filters: {
        chaine?: string;
    };
}

export default function JournauxIndex({ journaux, filters }: JournauxProps) {
    const [selectedChaine, setSelectedChaine] = useState(filters.chaine || '');

    const handleFilterChange = (chaine: string) => {
        setSelectedChaine(chaine);
        router.get('/journaux', { chaine: chaine || null }, { preserveState: true });
    };

    return (
        <FrontendLayout title="Journaux Télévisés">
            <Head title="Journaux Télévisés - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-4">Journaux Télévisés</h1>

                {/* Filtres */}
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => handleFilterChange('')}
                        className={`px-4 py-2 rounded ${
                            !selectedChaine
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Tout
                    </button>
                    <button
                        onClick={() => handleFilterChange('ORTM 1')}
                        className={`px-4 py-2 rounded ${
                            selectedChaine === 'ORTM 1'
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        ORTM 1
                    </button>
                    <button
                        onClick={() => handleFilterChange('ORTM 2')}
                        className={`px-4 py-2 rounded ${
                            selectedChaine === 'ORTM 2'
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        ORTM 2
                    </button>
                </div>

                {/* Liste des journaux */}
                {journaux.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {journaux.data.map((journal) => (
                            <Link
                                key={journal.id}
                                href={`/journaux/${journal.slug}`}
                                className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                {journal.video_url && (
                                    <div className="relative w-full h-48 bg-gray-200">
                                        <video
                                            src={journal.video_url}
                                            className="w-full h-full object-cover"
                                            controls={false}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                            <svg
                                                className="w-16 h-16 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                )}
                                <div className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-lg font-bold">{journal.nom}</h3>
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                                            {journal.chaine}
                                        </span>
                                    </div>
                                    {journal.description && (
                                        <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                                            {journal.description}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-400">
                                        {new Date(journal.date_diffusion).toLocaleDateString('fr-FR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun journal télévisé disponible.</p>
                    </div>
                )}

                {/* Pagination */}
                {journaux.links && journaux.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {journaux.links.map((link: any, index: number) => (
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
