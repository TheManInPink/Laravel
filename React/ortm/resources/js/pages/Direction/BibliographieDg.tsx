import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@inertiajs/react';

interface BibliographieDg {
    id: number;
    nom_dg: string;
    periode?: string;
    biographie?: string;
    photo_url?: string;
    photo_path?: string;
}

interface BibliographieDgProps {
    bibliographies: BibliographieDg[];
}

export default function BibliographieDg({ bibliographies }: BibliographieDgProps) {
    return (
        <FrontendLayout title="Bibliographie des anciens DG">
            <Head title="Bibliographie des anciens DG - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">Bibliographie des anciens DG</h1>

                {bibliographies.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {bibliographies.map((dg) => (
                            <div
                                key={dg.id}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                            >
                                {dg.photo_url && (
                                    <img
                                        src={dg.photo_url}
                                        alt={dg.nom_dg}
                                        className="w-full h-64 object-cover rounded-lg mb-4"
                                    />
                                )}
                                <h3 className="text-xl font-bold text-red-600 mb-2">{dg.nom_dg}</h3>
                                {dg.periode && (
                                    <p className="text-sm text-gray-600 mb-4">Période : {dg.periode}</p>
                                )}
                                {dg.biographie && (
                                    <p className="text-gray-700 line-clamp-4">{dg.biographie}</p>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Aucune bibliographie disponible pour le moment.</p>
                    </div>
                )}
            </div>
        </FrontendLayout>
    );
}
