import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@/components/Head';
import { Link } from '@inertiajs/react';

interface Tarif {
    id: number;
    titre: string;
    description?: string;
    fichier_url?: string;
    fichier_path?: string;
}

interface TarifsProps {
    tarifs: Tarif[];
}

export default function Tarifs({ tarifs }: TarifsProps) {
    return (
        <FrontendLayout title="Tarifs des prestations">
            <Head title="Tarifs des prestations - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Tarifs des prestations</h1>

                {tarifs.length > 0 ? (
                    <div className="space-y-6">
                        {tarifs.map((tarif) => (
                            <div
                                key={tarif.id}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                <h3 className="text-xl font-bold text-red-600 mb-2">{tarif.titre}</h3>
                                {tarif.description && (
                                    <p className="text-gray-700 mb-4">{tarif.description}</p>
                                )}
                                {(tarif.fichier_url || tarif.fichier_path) && (
                                    <Link
                                        href={`/download/tarif/${tarif.id}`}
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
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun tarif disponible pour le moment.</p>
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}
