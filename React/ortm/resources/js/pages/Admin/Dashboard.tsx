import { AdminLayout } from '@/layouts/AdminLayout';
import { Link } from '@inertiajs/react';

interface Stat {
    articles: number;
    emissions: number;
    journaux: number;
    sports: number;
    a_la_une: number;
    communiques: number;
    newsletter: number;
    recent_logs: Array<{
        id: number;
        action: string;
        description: string;
        created_at: string;
        user: {
            name: string;
        };
    }>;
}

interface DashboardProps {
    stats: Stat;
}

export default function Dashboard({ stats }: DashboardProps) {
    return (
        <AdminLayout title="Dashboard">
            <div className="space-y-6">
                {/* Statistiques */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Articles</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.articles}</p>
                        <Link
                            href="/admin/articles"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Voir tous →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Émissions</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.emissions}</p>
                        <Link
                            href="/admin/emissions"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Voir tous →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Journaux Télévisés</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.journaux}</p>
                        <Link
                            href="/admin/journaux-televises"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Voir tous →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Sports</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.sports}</p>
                        <Link
                            href="/admin/sports"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Voir tous →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">À la Une</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.a_la_une}</p>
                        <Link
                            href="/admin/a-la-une"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Gérer →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Communiqués</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.communiques}</p>
                        <Link
                            href="/admin/communiques"
                            className="text-sm text-red-600 hover:text-red-700 mt-2 inline-block"
                        >
                            Gérer →
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-gray-500 text-sm font-medium">Newsletter</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.newsletter}</p>
                        <span className="text-sm text-gray-500 mt-2 inline-block">
                            Abonnés actifs
                        </span>
                    </div>
                </div>

                {/* Logs récents */}
                <div className="bg-white rounded-lg shadow">
                    <div className="p-6 border-b">
                        <h3 className="text-lg font-semibold">Activité récente</h3>
                    </div>
                    <div className="p-6">
                        {stats.recent_logs.length > 0 ? (
                            <div className="space-y-4">
                                {stats.recent_logs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="flex items-center justify-between py-2 border-b last:border-0"
                                    >
                                        <div>
                                            <p className="font-medium">{log.description}</p>
                                            <p className="text-sm text-gray-500">
                                                Par {log.user.name} • {log.action} •{' '}
                                                {new Date(log.created_at).toLocaleString('fr-FR')}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">Aucune activité récente</p>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
