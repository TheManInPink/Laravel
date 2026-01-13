import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@/components/Head';
import { ArticlesCarousel } from '@/components/ArticlesCarousel';
import { Link } from '@inertiajs/react';

interface Article {
    id: number;
    titre: string;
    slug: string;
    resume?: string;
    image_url?: string;
    published_at: string;
    category?: { nom: string; slug: string };
}

interface Emission {
    id: number;
    titre: string;
    slug: string;
    date_emission: string;
}

interface JournalTelevise {
    id: number;
    nom: string;
    slug: string;
    chaine: string;
}

interface Communique {
    id: number;
    titre: string;
    date: string;
}

interface HomeProps {
    aLaUne?: any[];
    communiques: Communique[];
    derniersArticles: Article[];
    articlesRecents: Article[];
    emissionsDuJour: Emission[];
    journauxDuJour: JournalTelevise[];
}

export default function Home({
    aLaUne = [],
    communiques,
    derniersArticles,
    articlesRecents,
    emissionsDuJour,
    journauxDuJour,
}: HomeProps) {
    return (
        <FrontendLayout title="Accueil" aLaUne={aLaUne}>
            <Head title="Accueil - ORTM" />

            {/* Derniers Articles - Défilement automatique */}
            {derniersArticles.length > 0 && (
                <ArticlesCarousel
                    articles={derniersArticles}
                    title="Derniers Articles"
                    autoScroll={true}
                    scrollInterval={5000}
                />
            )}

            {/* Articles récents */}
            {articlesRecents.length > 0 && (
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-red-600">Articles récents</h2>
                        <Link
                            href="/actualites"
                            className="text-red-600 hover:underline font-semibold"
                        >
                            Voir tout →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {articlesRecents.slice(0, 6).map((article) => (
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
                                    <p className="text-xs text-gray-400">
                                        {new Date(article.published_at).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Émissions et journaux du jour */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {emissionsDuJour.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-red-600">
                            Émissions du jour
                        </h2>
                        <div className="space-y-3">
                            {emissionsDuJour.map((emission) => (
                                <Link
                                    key={emission.id}
                                    href={`/emissions/${emission.slug}`}
                                    className="block p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <h3 className="font-bold">{emission.titre}</h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {new Date(emission.date_emission).toLocaleDateString(
                                            'fr-FR',
                                        )}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {journauxDuJour.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-red-600">
                            Journaux télévisés du jour
                        </h2>
                        <div className="space-y-3">
                            {journauxDuJour.map((journal) => (
                                <Link
                                    key={journal.id}
                                    href={`/journaux/${journal.slug}`}
                                    className="block p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-bold">{journal.nom}</h3>
                                            <p className="text-sm text-gray-600">{journal.chaine}</p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </FrontendLayout>
    );
}
