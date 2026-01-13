import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { CommuniquesSection } from '@/components/CommuniquesSection';
import { Head, usePage } from '@inertiajs/react';
import { ReactNode } from 'react';

interface ALaUneItem {
    id: number;
    titre: string;
    description?: string;
    lien?: string;
    ordre: number;
}

interface FrontendLayoutProps {
    children: ReactNode;
    title?: string;
    aLaUne?: ALaUneItem[];
}

export function FrontendLayout({ children, title, aLaUne = [] }: FrontendLayoutProps) {
    const { communiques } = usePage().props as any;

    return (
        <>
            <Head title={title} />
            <div className="min-h-screen flex flex-col">
                <Header aLaUne={aLaUne} />
                <main className="flex-1 container mx-auto px-4 py-8">
                    {/* Communiqués du Conseil des Ministres - Affichés sur toutes les pages */}
                    <CommuniquesSection communiques={communiques} />
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
}
