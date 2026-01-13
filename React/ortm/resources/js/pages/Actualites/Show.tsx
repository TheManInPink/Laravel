import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

interface Article {
    id: number;
    titre: string;
    slug: string;
    contenu: string;
    resume?: string;
    image_url?: string;
    published_at: string;
    category?: { nom: string; slug: string };
    region?: { nom: string; slug: string };
    user?: { name: string };
}

interface ActualitesShowProps {
    article: Article;
    articlesSimilaires: Article[];
}

export default function ActualitesShow({ article, articlesSimilaires }: ActualitesShowProps) {
    return (
        <FrontendLayout title={article.titre}>
            <Head title={`${article.titre} - ORTM`} />

            <article className="max-w-4xl mx-auto">
                {/* En-tête de l'article */}
                <div className="mb-6">
                    {article.category && (
                        <Link
                            href={`/actualites?categorie=${article.category.slug}`}
                            className="text-red-600 hover:underline font-semibold text-sm"
                        >
                            {article.category.nom}
                        </Link>
                    )}
                    <h1 className="text-3xl font-bold text-red-600 mt-2 mb-4">{article.titre}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>
                            {new Date(article.published_at).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                        {article.user && <span>Par {article.user.name}</span>}
                        {article.region && (
                            <Link
                                href={`/regions/${article.region.slug}`}
                                className="hover:text-red-600"
                            >
                                {article.region.nom}
                            </Link>
                        )}
                    </div>
                </div>

                {/* Image principale */}
                {article.image_url && (
                    <div className="mb-8">
                        <img
                            src={article.image_url}
                            alt={article.titre}
                            className="w-full rounded-lg shadow-lg"
                        />
                    </div>
                )}

                {/* Contenu */}
                <div
                    className="prose prose-lg max-w-none mb-12"
                    dangerouslySetInnerHTML={{ __html: article.contenu }}
                />

                {/* Articles similaires */}
                {articlesSimilaires.length > 0 && (
                    <div className="mt-12 border-t pt-8">
                        <h2 className="text-2xl font-bold text-red-600 mb-6">Articles similaires</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {articlesSimilaires.map((similaire) => (
                                <Link
                                    key={similaire.id}
                                    href={`/actualites/${similaire.slug}`}
                                    className="flex gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    {similaire.image_url && (
                                        <img
                                            src={similaire.image_url}
                                            alt={similaire.titre}
                                            className="w-32 h-24 object-cover rounded"
                                        />
                                    )}
                                    <div className="flex-1">
                                        <h3 className="font-bold mb-2 line-clamp-2">
                                            {similaire.titre}
                                        </h3>
                                        <p className="text-xs text-gray-400">
                                            {new Date(similaire.published_at).toLocaleDateString('fr-FR')}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </FrontendLayout>
    );
}
