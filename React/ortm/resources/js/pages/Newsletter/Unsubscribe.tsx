import { FrontendLayout } from '@/layouts/FrontendLayout';
import { Head } from '@/components/Head';
import { useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Unsubscribe() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/newsletter/unsubscribe', {
            preserveScroll: true,
        });
    };

    return (
        <FrontendLayout>
            <Head
                title="Désinscription Newsletter"
                description="Désinscrivez-vous de la newsletter ORTM"
            />
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">
                        Désinscription de la Newsletter
                    </h1>
                    <p className="text-gray-600 mb-6">
                        Entrez votre adresse email pour vous désinscrire de notre newsletter.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Adresse email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Traitement...' : 'Me désinscrire'}
                        </button>
                    </form>
                </div>
            </div>
        </FrontendLayout>
    );
}
