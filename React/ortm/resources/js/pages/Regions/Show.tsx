import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

interface Article {
    id: number;
    titre: string;
    slug: string;
    resume?: string;
    image_url?: string;
    published_at: string;
    category?: { nom: string };
}

interface Region {
    id: number;
    nom: string;
    slug: string;
    description?: string;
}

interface RegionsShowProps {
    region: Region;
    articles: {
        data: Article[];
        links: any;
        meta: any;
    };
}

export default function RegionsShow({ region, articles }: RegionsShowProps) {
    return (
        <FrontendLayout title={`Échos de ${region.nom}`}>
            <Head title={`Échos de ${region.nom} - ORTM`} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-4">Échos de {region.nom}</h1>
                {region.description && (
                    <p className="text-gray-700 mb-6">{region.description}</p>
                )}

                {articles.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {articles.data.map((article) => (
                            <Link
                                key={article.id}
                                href={`/actualites/${article.slug}`}
                                className="flex gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                            >
                                {article.image_url && (
                                    <img
                                        src={article.image_url}
                                        alt={article.titre}
                                        className="w-32 h-24 object-cover rounded"
                                    />
                                )}
                                <div className="flex-1">
                                    {article.category && (
                                        <span className="text-xs text-red-600 font-semibold">
                                            {article.category.nom}
                                        </span>
                                    )}
                                    <h3 className="font-bold mt-1 mb-2 line-clamp-2">
                                        {article.titre}
                                    </h3>
                                    {article.resume && (
                                        <p className="text-gray-600 text-sm line-clamp-2 mb-2">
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
                        <p className="text-gray-600">Aucun article disponible pour cette région.</p>
                    </div>
                )}

                {/* Pagination */}
                {articles.links && articles.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {articles.links.map((link: any, index: number) => (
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
