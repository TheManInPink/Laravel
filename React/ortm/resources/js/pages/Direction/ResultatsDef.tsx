import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@/components/Head';
import { Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface ResultatDef {
    id: number;
    annee: number;
    region?: { nom: string };
    sous_region?: { nom: string };
    filiere?: string;
    fichier_url?: string;
    fichier_path?: string;
}

interface ResultatsDefProps {
    resultats: {
        data: ResultatDef[];
        links: any;
        meta: any;
    };
    annees: number[];
    regions: { id: number; nom: string }[];
    filieres: string[];
    filters: {
        annee?: number;
        region?: number;
        filiere?: string;
    };
}

export default function ResultatsDef({ resultats, annees, regions, filieres, filters }: ResultatsDefProps) {
    const [selectedAnnee, setSelectedAnnee] = useState(filters.annee || new Date().getFullYear());
    const [selectedRegion, setSelectedRegion] = useState(filters.region || '');
    const [selectedFiliere, setSelectedFiliere] = useState(filters.filiere || '');

    const handleFilterChange = () => {
        router.get(
            '/direction/resultats-def',
            {
                annee: selectedAnnee || null,
                region: selectedRegion || null,
                filiere: selectedFiliere || null,
            },
            { preserveState: true },
        );
    };

    return (
        <FrontendLayout title="Résultats du DEF">
            <Head title="Résultats du DEF - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Résultats du DEF</h1>

                {/* Filtres */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Année</label>
                            <select
                                value={selectedAnnee}
                                onChange={(e) => setSelectedAnnee(Number(e.target.value))}
                                className="w-full px-4 py-2 border border-gray-300 rounded"
                            >
                                {annees.map((annee) => (
                                    <option key={annee} value={annee}>
                                        {annee}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Région</label>
                            <select
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded"
                            >
                                <option value="">Toutes les régions</option>
                                {regions.map((region) => (
                                    <option key={region.id} value={region.id}>
                                        {region.nom}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">Filière</label>
                            <select
                                value={selectedFiliere}
                                onChange={(e) => setSelectedFiliere(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded"
                            >
                                <option value="">Toutes les filières</option>
                                {filieres.map((filiere) => (
                                    <option key={filiere} value={filiere}>
                                        {filiere}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <button
                        onClick={handleFilterChange}
                        className="mt-4 px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Rechercher
                    </button>
                </div>

                {/* Liste des résultats */}
                {resultats.data.length > 0 ? (
                    <div className="space-y-4">
                        {resultats.data.map((resultat) => (
                            <div
                                key={resultat.id}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-red-600 mb-2">
                                            Résultats DEF {resultat.annee}
                                        </h3>
                                        <div className="flex gap-4 text-sm text-gray-600">
                                            {resultat.region && <span>Région : {resultat.region.nom}</span>}
                                            {resultat.sous_region && (
                                                <span>Sous-région : {resultat.sous_region.nom}</span>
                                            )}
                                            {resultat.filiere && <span>Filière : {resultat.filiere}</span>}
                                        </div>
                                    </div>
                                    {(resultat.fichier_url || resultat.fichier_path) && (
                                        <Link
                                            href={`/download/resultat-def/${resultat.id}`}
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
                                            Télécharger
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucun résultat disponible pour ces critères.</p>
                    </div>
                )}

                {/* Pagination */}
                {resultats.links && resultats.links.length > 3 && (
                    <div className="mt-8 flex justify-center gap-2">
                        {resultats.links.map((link: any, index: number) => (
                            <a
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
