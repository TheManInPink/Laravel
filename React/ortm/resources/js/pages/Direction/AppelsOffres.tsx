import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

interface AppelOffre {
    id: number;
    titre: string;
    description?: string;
    date_publication: string;
    date_limite?: string;
    fichier_url?: string;
    fichier_path?: string;
}

interface AppelsOffresProps {
    appelsOffres: {
        data: AppelOffre[];
        links: any;
        meta: any;
    };
}

export default function AppelsOffres({ appelsOffres }: AppelsOffresProps) {
    return (
        <FrontendLayout title="Appels d'Offres">
            <Head title="Appels d'Offres - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Appels d'Offres</h1>

                {appelsOffres.data.length > 0 ? (
                    <div className="space-y-6">
                        {appelsOffres.data.map((appel) => (
                            <div
                                key={appel.id}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                <h3 className="text-xl font-bold text-red-600 mb-2">{appel.titre}</h3>
                                {appel.description && (
                                    <p className="text-gray-700 mb-4">{appel.description}</p>
                                )}
                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                    <span>
                                        Publié le{' '}
                                        {new Date(appel.date_publication).toLocaleDateString('fr-FR')}
                                    </span>
                                    {appel.date_limite && (
                                        <span>
                                            Date limite :{' '}
                                            {new Date(appel.date_limite).toLocaleDateString('fr-FR')}
                                        </span>
                                    )}
                                </div>
                                {appel.fichier_url && (
                                    <a
                                        href={appel.fichier_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                                    >
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                            />
                                        </svg>
                                        Télécharger le document
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun appel d'offres disponible pour le moment.</p>
                    </div>
                )}

                {/* Pagination */}
                {appelsOffres.links && appelsOffres.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {appelsOffres.links.map((link: any, index: number) => (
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
