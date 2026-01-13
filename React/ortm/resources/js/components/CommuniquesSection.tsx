import { Link } from '@inertiajs/react';

interface Communique {
    id: number;
    titre: string;
    date: string;
    jour?: number;
    mois?: number;
    annee?: number;
}

interface CommuniquesSectionProps {
    communiques?: Communique[];
    className?: string;
}

export function CommuniquesSection({ communiques = [], className = '' }: CommuniquesSectionProps) {
    if (communiques.length === 0) {
        return null;
    }

    return (
        <section className={`mb-8 ${className}`}>
            <h2 className="text-xl font-bold mb-4 text-red-600">
                COMMUNIQUE DU CONSEIL DES MINISTRES
            </h2>
            <div className="bg-gray-100 p-4 rounded-lg">
                <div className="space-y-3">
                    {communiques.map((communique) => {
                        // Formater la date
                        let dateStr = '';
                        if (communique.date) {
                            dateStr = new Date(communique.date).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            });
                        } else if (communique.jour && communique.mois && communique.annee) {
                            const moisNoms = [
                                'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
                                'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
                            ];
                            dateStr = `${communique.jour} ${moisNoms[communique.mois - 1]} ${communique.annee}`;
                        }

                        return (
                            <div key={communique.id} className="border-b border-gray-300 pb-2 last:border-0">
                                <Link
                                    href="#"
                                    className="text-blue-600 hover:underline font-semibold block"
                                >
                                    {communique.titre}
                                </Link>
                                {dateStr && (
                                    <p className="text-sm text-gray-600 mt-1">{dateStr}</p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
