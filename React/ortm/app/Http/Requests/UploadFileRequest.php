<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UploadFileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $maxSize = match ($this->input('type')) {
            'image' => 5120, // 5MB
            'video' => 102400, // 100MB
            'audio' => 51200, // 50MB
            'document' => 10240, // 10MB
            default => 10240,
        };

        return [
            'file' => [
                'required',
                'file',
                "max:{$maxSize}",
                function ($attribute, $value, $fail) {
                    if (!$value) {
                        return;
                    }

                    $mimeType = $value->getMimeType();
                    $type = $this->input('type');

                    $allowedMimes = match ($type) {
                        'image' => [
                            'image/jpeg',
                            'image/png',
                            'image/gif',
                            'image/webp',
                            'image/svg+xml',
                        ],
                        'video' => [
                            'video/mp4',
                            'video/mpeg',
                            'video/quicktime',
                            'video/x-msvideo',
                            'video/webm',
                        ],
                        'audio' => [
                            'audio/mpeg',
                            'audio/mp3',
                            'audio/wav',
                            'audio/ogg',
                            'audio/webm',
                        ],
                        'document' => [
                            'application/pdf',
                            'application/msword',
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                            'application/vnd.ms-excel',
                            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                        ],
                        default => [],
                    };

                    if (!in_array($mimeType, $allowedMimes)) {
                        $fail("Le type de fichier {$mimeType} n'est pas autorisé pour {$type}.");
                    }

                    // Vérifier l'extension pour sécurité supplémentaire
                    $extension = strtolower($value->getClientOriginalExtension());
                    $allowedExtensions = match ($type) {
                        'image' => ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'],
                        'video' => ['mp4', 'mpeg', 'mov', 'avi', 'webm'],
                        'audio' => ['mp3', 'wav', 'ogg', 'webm'],
                        'document' => ['pdf', 'doc', 'docx', 'xls', 'xlsx'],
                        default => [],
                    };

                    if (!in_array($extension, $allowedExtensions)) {
                        $fail("L'extension .{$extension} n'est pas autorisée pour {$type}.");
                    }
                },
            ],
            'type' => [
                'required',
                Rule::in(['image', 'video', 'audio', 'document']),
            ],
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'file.required' => 'Veuillez sélectionner un fichier.',
            'file.file' => 'Le fichier doit être valide.',
            'file.max' => 'Le fichier est trop volumineux.',
            'type.required' => 'Le type de fichier est requis.',
            'type.in' => 'Le type de fichier n\'est pas valide.',
        ];
    }
}
