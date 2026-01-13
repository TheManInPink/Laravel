import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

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
    emission?: { titre: string };
    user?: { name: string };
}

interface SportShowProps {
    sport: Sport;
    sportsSimilaires: Sport[];
}

export default function SportShow({ sport, sportsSimilaires }: SportShowProps) {
    return (
        <FrontendLayout title={sport.titre}>
            <Head title={`${sport.titre} - ORTM`} />

            <article className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded font-semibold text-sm">
                            {sport.type === 'article' ? 'Article' : 'Émission'}
                        </span>
                        {sport.categorie && (
                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm">
                                {sport.categorie}
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl font-bold text-red-600 mb-4">{sport.titre}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>
                            {new Date(sport.date).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                        {sport.user && <span>Par {sport.user.name}</span>}
                        {sport.emission && <span>Émission : {sport.emission.titre}</span>}
                    </div>
                </div>

                {/* Image ou vidéo */}
                {sport.video_url && (
                    <div className="mb-8">
                        <video src={sport.video_url} controls className="w-full rounded-lg shadow-lg">
                            Votre navigateur ne supporte pas la lecture de vidéos.
                        </video>
                    </div>
                )}

                {sport.image_url && !sport.video_url && (
                    <div className="mb-8">
                        <img
                            src={sport.image_url}
                            alt={sport.titre}
                            className="w-full rounded-lg shadow-lg"
                        />
                    </div>
                )}

                {/* Contenu */}
                <div
                    className="prose prose-lg max-w-none mb-12"
                    dangerouslySetInnerHTML={{ __html: sport.contenu }}
                />

                {/* Articles similaires */}
                {sportsSimilaires.length > 0 && (
                    <div className="mt-12 border-t pt-8">
                        <h2 className="text-2xl font-bold text-red-600 mb-6">Contenus similaires</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {sportsSimilaires.map((similaire) => (
                                <Link
                                    key={similaire.id}
                                    href={`/sport/${similaire.slug}`}
                                    className="block p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <h3 className="font-bold mb-2">{similaire.titre}</h3>
                                    <p className="text-xs text-gray-400">
                                        {new Date(similaire.date).toLocaleDateString('fr-FR')}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </FrontendLayout>
    );
}
