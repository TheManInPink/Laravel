import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@inertiajs/react';

interface JournalTelevise {
    id: number;
    nom: string;
    slug: string;
    chaine: string;
    heure_diffusion: string;
    date_diffusion: string;
    description?: string;
    video_url?: string;
    video_path?: string;
}

interface JournauxShowProps {
    journal: JournalTelevise;
}

export default function JournauxShow({ journal }: JournauxShowProps) {
    return (
        <FrontendLayout title={journal.nom}>
            <Head title={`${journal.nom} - ORTM`} />

            <article className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded font-semibold">
                            {journal.chaine}
                        </span>
                        <span className="text-gray-600">
                            {new Date(journal.date_diffusion).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </span>
                    </div>
                    <h1 className="text-3xl font-bold text-red-600 mb-4">{journal.nom}</h1>
                    {journal.description && (
                        <p className="text-gray-700 mb-6">{journal.description}</p>
                    )}
                </div>

                {journal.video_url && (
                    <div className="mb-8">
                        <video
                            src={journal.video_url}
                            controls
                            className="w-full rounded-lg shadow-lg"
                        >
                            Votre navigateur ne supporte pas la lecture de vidéos.
                        </video>
                    </div>
                )}

                {!journal.video_url && (
                    <div className="bg-gray-100 rounded-lg p-12 text-center mb-8">
                        <p className="text-gray-600">Vidéo non disponible pour le moment.</p>
                    </div>
                )}
            </article>
        </FrontendLayout>
    );
}
