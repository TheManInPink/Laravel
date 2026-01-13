import { router } from '@inertiajs/react';
import { useState } from 'react';

interface FileUploadFromUrlProps {
    type: 'image' | 'video' | 'audio' | 'document';
    onUploadSuccess?: (data: { url: string }) => void;
    onUploadError?: (error: string) => void;
    className?: string;
}

export function FileUploadFromUrl({
    type,
    onUploadSuccess,
    onUploadError,
    className = '',
}: FileUploadFromUrlProps) {
    const [url, setUrl] = useState('');
    const [uploading, setUploading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url.trim()) {
            onUploadError?.('Veuillez entrer une URL');
            return;
        }

        setUploading(true);

        try {
            const response = await fetch('/admin/upload-from-url', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content') || '',
                },
                body: JSON.stringify({ url, type }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                onUploadSuccess?.(data);
                setUrl('');
            } else {
                onUploadError?.(data.message || 'Erreur lors de l\'upload depuis l\'URL');
            }
        } catch (error) {
            onUploadError?.('Erreur lors de l\'upload depuis l\'URL');
        } finally {
            setUploading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={className}>
            <div className="flex gap-2">
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Entrez l'URL du fichier"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded"
                    disabled={uploading}
                />
                <button
                    type="submit"
                    disabled={uploading || !url.trim()}
                    className={`px-4 py-2 rounded ${
                        uploading || !url.trim()
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-red-600 hover:bg-red-700 text-white'
                    }`}
                >
                    {uploading ? 'Chargement...' : 'Importer'}
                </button>
            </div>
        </form>
    );
}
