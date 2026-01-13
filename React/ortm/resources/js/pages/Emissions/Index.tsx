import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface Emission {
    id: number;
    titre: string;
    slug: string;
    description?: string;
    date_emission: string;
    type_chaine?: string;
    video_url?: string;
    audio_url?: string;
}

interface Radio {
    id: number;
    nom: string;
    slug: string;
}

interface EmissionsProps {
    emissions: {
        data: Emission[];
        links: any;
        meta: any;
    };
    radios: Radio[];
    currentType?: string;
}

export default function EmissionsIndex({ emissions, radios, currentType }: EmissionsProps) {
    const [selectedType, setSelectedType] = useState(currentType || '');

    const handleTypeChange = (type: string) => {
        setSelectedType(type);
        router.get('/emissions', { type: type || null }, { preserveState: true });
    };

    const types = ['ORTM 1', 'ORTM 2', 'LA CHAINE 2', 'RADIO MALI', 'RADIO RURAL'];

    return (
        <FrontendLayout title="Émissions">
            <Head title="Émissions - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Émissions</h1>

                {/* Filtres */}
                <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => handleTypeChange('')}
                            className={`px-4 py-2 rounded ${
                                !selectedType
                                    ? 'bg-red-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                        >
                            Tout
                        </button>
                        {types.map((type) => (
                            <button
                                key={type}
                                onClick={() => handleTypeChange(type)}
                                className={`px-4 py-2 rounded ${
                                    selectedType === type
                                        ? 'bg-red-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Liste des émissions */}
                {emissions.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {emissions.data.map((emission) => (
                            <Link
                                key={emission.id}
                                href={`/emissions/${emission.slug}`}
                                className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                <div className="p-4">
                                    {emission.type_chaine && (
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded mb-2 inline-block">
                                            {emission.type_chaine}
                                        </span>
                                    )}
                                    <h3 className="text-lg font-bold mb-2 line-clamp-2">
                                        {emission.titre}
                                    </h3>
                                    {emission.description && (
                                        <p className="text-gray-600 text-sm line-clamp-3 mb-2">
                                            {emission.description}
                                        </p>
                                    )}
                                    <p className="text-xs text-gray-400">
                                        {new Date(emission.date_emission).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucune émission disponible.</p>
                    </div>
                )}

                {/* Pagination */}
                {emissions.links && emissions.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {emissions.links.map((link: any, index: number) => (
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
