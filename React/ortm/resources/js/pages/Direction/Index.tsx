import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

export default function DirectionIndex() {
    const sections = [
        {
            title: 'Appels d\'Offres',
            slug: 'appels-offres',
            description: 'Consultez les appels d\'offres de l\'ORTM',
        },
        {
            title: 'CV de nos agents',
            slug: 'cv-agents',
            description: 'Découvrez les profils de nos agents',
        },
        {
            title: 'Tarifs des prestations',
            slug: 'tarifs',
            description: 'Consultez nos tarifs de prestations',
        },
        {
            title: 'Résultats du BAC',
            slug: 'resultats-bac',
            description: 'Consultez les résultats du baccalauréat',
        },
        {
            title: 'Résultats du DEF',
            slug: 'resultats-def',
            description: 'Consultez les résultats du Diplôme d\'Études Fondamentales',
        },
        {
            title: 'Bibliographie des anciens DG',
            slug: 'bibliographie-dg',
            description: 'Découvrez la bibliographie des anciens Directeurs Généraux',
        },
    ];

    return (
        <FrontendLayout title="La Direction">
            <Head title="La Direction - ORTM" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-red-600 mb-6">La Direction</h1>
                <p className="text-gray-700 mb-8">
                    Bienvenue dans la section de la Direction de l'ORTM. Vous trouverez ici toutes les
                    informations administratives et institutionnelles.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sections.map((section) => (
                        <Link
                            key={section.slug}
                            href={`/direction/${section.slug}`}
                            className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                        >
                            <h3 className="text-xl font-bold text-red-600 mb-2">{section.title}</h3>
                            <p className="text-gray-600 text-sm">{section.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </FrontendLayout>
    );
}
