import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

interface Emission {
    id: number;
    titre: string;
    slug: string;
    contenu: string;
    description?: string;
    animateur?: string;
    date_emission: string;
    type_chaine?: string;
    video_url?: string;
    audio_url?: string;
    region?: { nom: string; slug: string };
    radio?: { nom: string; slug: string };
}

interface EmissionsShowProps {
    emission: Emission;
    emissionsSimilaires: Emission[];
}

export default function EmissionsShow({ emission, emissionsSimilaires }: EmissionsShowProps) {
    return (
        <FrontendLayout title={emission.titre}>
            <Head title={`${emission.titre} - ORTM`} />

            <article className="max-w-4xl mx-auto">
                <div className="mb-6">
                    {emission.type_chaine && (
                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded font-semibold text-sm mb-2 inline-block">
                            {emission.type_chaine}
                        </span>
                    )}
                    <h1 className="text-3xl font-bold text-red-600 mt-2 mb-4">{emission.titre}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <span>
                            {new Date(emission.date_emission).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                        {emission.animateur && <span>Animateur : {emission.animateur}</span>}
                        {emission.region && (
                            <Link
                                href={`/regions/${emission.region.slug}`}
                                className="hover:text-red-600"
                            >
                                {emission.region.nom}
                            </Link>
                        )}
                    </div>
                    {emission.description && (
                        <p className="text-gray-700 mb-6">{emission.description}</p>
                    )}
                </div>

                {/* Vidéo ou Audio */}
                {emission.video_url && (
                    <div className="mb-8">
                        <video src={emission.video_url} controls className="w-full rounded-lg shadow-lg">
                            Votre navigateur ne supporte pas la lecture de vidéos.
                        </video>
                    </div>
                )}

                {emission.audio_url && !emission.video_url && (
                    <div className="mb-8">
                        <audio src={emission.audio_url} controls className="w-full">
                            Votre navigateur ne supporte pas la lecture audio.
                        </audio>
                    </div>
                )}

                {/* Contenu */}
                <div
                    className="prose prose-lg max-w-none mb-12"
                    dangerouslySetInnerHTML={{ __html: emission.contenu }}
                />

                {/* Émissions similaires */}
                {emissionsSimilaires.length > 0 && (
                    <div className="mt-12 border-t pt-8">
                        <h2 className="text-2xl font-bold text-red-600 mb-6">Émissions similaires</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {emissionsSimilaires.map((similaire) => (
                                <Link
                                    key={similaire.id}
                                    href={`/emissions/${similaire.slug}`}
                                    className="block p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <h3 className="font-bold mb-2">{similaire.titre}</h3>
                                    <p className="text-xs text-gray-400">
                                        {new Date(similaire.date_emission).toLocaleDateString('fr-FR')}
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
