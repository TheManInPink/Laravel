<?php

namespace App\Services;

use App\Models\AdminLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class AdminLogService
{
    /**
     * Log an admin action.
     */
    public static function log(
        string $action,
        Model $model,
        ?array $oldValues = null,
        ?array $newValues = null,
        ?string $description = null
    ): AdminLog {
        $request = request();
        $user = Auth::user();

        return AdminLog::create([
            'user_id' => $user?->id ?? 0,
            'action' => $action,
            'model_type' => get_class($model),
            'model_id' => $model->getKey(),
            'old_values' => $oldValues,
            'new_values' => $newValues,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'description' => $description ?? self::generateDescription($action, $model),
        ]);
    }

    /**
     * Log a generic action (without a model).
     */
    public static function logAction(
        string $action,
        ?string $description = null,
        ?array $data = null
    ): AdminLog {
        $request = request();
        $user = Auth::user();

        return AdminLog::create([
            'user_id' => $user?->id ?? 0,
            'action' => $action,
            'model_type' => null,
            'model_id' => null,
            'old_values' => null,
            'new_values' => $data,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'description' => $description ?? $action,
        ]);
    }

    /**
     * Generate a description for the log.
     */
    protected static function generateDescription(string $action, Model $model): string
    {
        $modelName = class_basename($model);

        $modelId = $model->getKey();

        return match ($action) {
            'create' => "Création de {$modelName} #{$modelId}",
            'update' => "Modification de {$modelName} #{$modelId}",
            'delete' => "Suppression de {$modelName} #{$modelId}",
            'restore' => "Restauration de {$modelName} #{$modelId}",
            default => "Action {$action} sur {$modelName} #{$modelId}",
        };
    }
}
