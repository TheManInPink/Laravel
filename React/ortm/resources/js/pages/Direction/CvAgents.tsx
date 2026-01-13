import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@inertiajs/react';

interface CvAgent {
    id: number;
    nom_agent: string;
    prenom_agent: string;
    poste?: string;
    fichier_url?: string;
    fichier_path?: string;
}

interface CvAgentsProps {
    cvAgents: CvAgent[];
}

export default function CvAgents({ cvAgents }: CvAgentsProps) {
    return (
        <FrontendLayout title="CV de nos agents">
            <Head title="CV de nos agents - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">CV de nos agents</h1>

                {cvAgents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cvAgents.map((agent) => (
                            <div
                                key={agent.id}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                <h3 className="text-xl font-bold text-red-600 mb-2">
                                    {agent.prenom_agent} {agent.nom_agent}
                                </h3>
                                {agent.poste && <p className="text-gray-600 mb-4">{agent.poste}</p>}
                                {agent.fichier_url && (
                                    <a
                                        href={agent.fichier_url}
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
                                        Télécharger le CV
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun CV disponible pour le moment.</p>
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}
