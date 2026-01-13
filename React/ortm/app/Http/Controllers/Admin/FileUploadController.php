<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\UploadFileRequest;
use App\Services\AdminLogService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class FileUploadController extends Controller
{
    /**
     * Upload a file with strict validation.
     */
    public function upload(UploadFileRequest $request)
    {
        $file = $request->file('file');
        $type = $request->input('type');
        $originalName = $file->getClientOriginalName();
        $extension = $file->getClientOriginalExtension();
        $fileName = Str::uuid() . '.' . $extension;
        
        // Déterminer le chemin selon le type
        $path = match ($type) {
            'image' => 'uploads/images',
            'video' => 'uploads/videos',
            'audio' => 'uploads/audios',
            'document' => 'uploads/documents',
            default => 'uploads',
        };

        // Stocker le fichier
        $storedPath = $file->storeAs($path, $fileName, 'public');

        // Logger l'action (log générique car pas de modèle)
        AdminLogService::logAction('upload_file', "Upload de fichier {$type} : {$originalName}", [
            'file' => $storedPath,
            'type' => $type,
            'original_name' => $originalName,
        ]);

        return response()->json([
            'success' => true,
            'path' => $storedPath,
            'url' => Storage::url($storedPath),
            'name' => $originalName,
            'size' => $file->getSize(),
            'mime_type' => $file->getMimeType(),
        ]);
    }

    /**
     * Upload from URL
     */
    public function uploadFromUrl(Request $request)
    {
        $request->validate([
            'url' => 'required|url|max:2048',
            'type' => 'required|in:image,video,audio,document',
        ]);

        $url = $request->input('url');
        $type = $request->input('type');

        // Logger l'action
        AdminLogService::logAction('upload_from_url', "Upload depuis URL {$type} : {$url}", [
            'url' => $url,
            'type' => $type,
        ]);

        return response()->json([
            'success' => true,
            'url' => $url,
            'type' => $type,
        ]);
    }

    /**
     * Delete a file.
     */
    public function delete(Request $request)
    {
        $request->validate([
            'path' => 'required|string',
        ]);

        $path = $request->input('path');
        
        if (Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
            
            // Logger l'action
            AdminLogService::logAction('delete_file', "Suppression de fichier : {$path}", [
                'path' => $path,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Fichier supprimé avec succès',
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Fichier non trouvé',
        ], 404);
    }
}
