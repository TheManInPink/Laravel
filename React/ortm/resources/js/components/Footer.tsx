import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export function Footer() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/newsletter/subscribe', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <footer className="bg-gray-900 text-white mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Newsletter */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Newsletter</h3>
                        <p className="text-gray-400 mb-4">
                            Restez informé de nos dernières actualités
                        </p>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="Votre adresse email"
                                className="px-4 py-2 rounded text-gray-900"
                                required
                            />
                            {errors.email && (
                                <p className="text-red-400 text-sm">{errors.email}</p>
                            )}
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors disabled:opacity-50"
                            >
                                {processing ? 'Inscription...' : "S'abonner"}
                            </button>
                        </form>
                    </div>

                    {/* Adresse et contacts */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Adresse et contacts</h3>
                        <div className="text-gray-400 space-y-2">
                            <p className="font-semibold text-white">
                                Office de Radio et Télévision du Mali
                            </p>
                            <p>Rue de la Marne, Bozola</p>
                            <p>BP 171 Bamako, Mali</p>
                            <p>
                                <a
                                    href="tel:+22320212019"
                                    className="hover:text-white transition-colors"
                                >
                                    +223 20 21 20 19
                                </a>
                            </p>
                            <p>
                                <a
                                    href="mailto:ortmortmml@gmail.com"
                                    className="hover:text-white transition-colors"
                                >
                                    ortmortmml@gmail.com
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* L'ORTM */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">L'ORTM</h3>
                        <ul className="text-gray-400 space-y-2">
                            <li>
                                <Link href="/direction" className="hover:text-white transition-colors">
                                    À propos de nous
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/direction/appels-offres"
                                    className="hover:text-white transition-colors"
                                >
                                    Publicités
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition-colors">
                                    Termes & Conditions
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition-colors">
                                    Politique de confidentialité
                                </a>
                            </li>
                        </ul>

                        {/* Réseaux sociaux */}
                        <div className="mt-6 flex gap-4">
                            <a
                                href="https://www.facebook.com/ortmofficiel/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="Facebook"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a
                                href="https://x.com/ortm7"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="Twitter/X"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.youtube.com/@ORTMRN1957"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors"
                                aria-label="YouTube"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} ORTM - Office de Radio et Télévision du Mali. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
}
