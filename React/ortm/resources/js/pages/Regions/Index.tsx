import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

interface Region {
    id: number;
    nom: string;
    slug: string;
    description?: string;
    articles_count?: number;
}

interface RegionsProps {
    regions: Region[];
}

export default function RegionsIndex({ regions }: RegionsProps) {
    return (
        <FrontendLayout title="Échos de nos régions">
            <Head title="Échos de nos régions - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Échos de nos régions</h1>

                {regions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {regions.map((region) => (
                            <Link
                                key={region.id}
                                href={`/regions/${region.slug}`}
                                className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                <h3 className="text-xl font-bold text-red-600 mb-2">{region.nom}</h3>
                                {region.description && (
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {region.description}
                                    </p>
                                )}
                                {region.articles_count !== undefined && (
                                    <p className="text-sm text-gray-400">
                                        {region.articles_count} article{region.articles_count > 1 ? 's' : ''}
                                    </p>
                                )}
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucune région disponible.</p>
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}
