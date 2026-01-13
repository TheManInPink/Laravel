import { router } from '@inertiajs/react';
import { useState, useRef } from 'react';

interface FileUploadProps {
    type: 'image' | 'video' | 'audio' | 'document';
    onUploadSuccess?: (data: { path: string; url: string; name: string }) => void;
    onUploadError?: (error: string) => void;
    accept?: string;
    maxSize?: number;
    className?: string;
}

export function FileUpload({
    type,
    onUploadSuccess,
    onUploadError,
    accept,
    maxSize,
    className = '',
}: FileUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        // Vérifier la taille
        if (maxSize && file.size > maxSize * 1024) {
            onUploadError?.(`Le fichier est trop volumineux (max: ${maxSize}KB)`);
            return;
        }

        setUploading(true);
        setProgress(0);

        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);

        try {
            const response = await fetch('/admin/upload', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content') || '',
                },
                body: formData,
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setProgress(100);
                onUploadSuccess?.(data);
            } else {
                onUploadError?.(data.message || 'Erreur lors de l\'upload');
            }
        } catch (error) {
            onUploadError?.('Erreur lors de l\'upload du fichier');
        } finally {
            setUploading(false);
            setProgress(0);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const getAcceptTypes = () => {
        if (accept) {
            return accept;
        }
        switch (type) {
            case 'image':
                return 'image/jpeg,image/png,image/gif,image/webp,image/svg+xml';
            case 'video':
                return 'video/mp4,video/mpeg,video/quicktime,video/x-msvideo,video/webm';
            case 'audio':
                return 'audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/webm';
            case 'document':
                return 'application/pdf,.doc,.docx,.xls,.xlsx';
            default:
                return '';
        }
    };

    return (
        <div className={className}>
            <input
                ref={fileInputRef}
                type="file"
                accept={getAcceptTypes()}
                onChange={handleFileChange}
                disabled={uploading}
                className="hidden"
                id={`file-upload-${type}`}
            />
            <label
                htmlFor={`file-upload-${type}`}
                className={`inline-block px-4 py-2 rounded cursor-pointer transition-colors ${
                    uploading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
            >
                {uploading ? 'Upload en cours...' : `Choisir un fichier ${type}`}
            </label>

            {uploading && (
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="bg-red-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}
        </div>
    );
}
