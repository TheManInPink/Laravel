import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

interface AdminLayoutProps extends PropsWithChildren {
    title?: string;
}

export function AdminLayout({ children, title = 'Administration' }: AdminLayoutProps) {
    const { auth } = usePage().props as any;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-gray-800 text-white">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-red-500">ORTM Admin</h1>
                    <p className="text-sm text-gray-400 mt-1">Panel d'administration</p>
                </div>

                <nav className="mt-8">
                    <Link
                        href="/admin/dashboard"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/articles"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Articles
                    </Link>
                    <Link
                        href="/admin/actualites"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Actualités
                    </Link>
                    <Link
                        href="/admin/emissions"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Émissions
                    </Link>
                    <Link
                        href="/admin/journaux-televises"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Journaux Télévisés
                    </Link>
                    <Link
                        href="/admin/sports"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Sports
                    </Link>
                    <Link
                        href="/admin/regions"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Régions
                    </Link>
                    <Link
                        href="/admin/a-la-une"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        À la Une
                    </Link>
                    <Link
                        href="/admin/communiques"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors"
                    >
                        Communiqués
                    </Link>
                    <Link
                        href="/"
                        className="block px-6 py-3 hover:bg-gray-700 transition-colors mt-4 border-t border-gray-700"
                    >
                        Retour au site
                    </Link>
                </nav>
            </aside>

            {/* Main content */}
            <div className="ml-64">
                {/* Top bar */}
                <header className="bg-white shadow-sm border-b">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <h2 className="text-xl font-semibold">{title}</h2>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                                {auth?.user?.name}
                            </span>
                            <Link
                                href="/logout"
                                method="post"
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Déconnexion
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
