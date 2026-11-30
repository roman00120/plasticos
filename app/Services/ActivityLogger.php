<?php

namespace App\Services;

use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ActivityLogger
{
    public static function log(
        string $action,
        string $module,
        ?int $subjectId = null,
        ?string $subjectLabel = null,
        ?Request $request = null
    ): void {
        $user = Auth::user();
        $req = $request ?: request();

        ActivityLog::create([
            'user_id' => $user?->id,
            'user_name' => $user?->name ?: 'Sistema / Anónimo',
            'action' => $action,
            'module' => $module,
            'subject_id' => $subjectId,
            'subject_label' => $subjectLabel,
            'ip_address' => $req?->ip(),
            'user_agent' => substr((string) $req?->userAgent(), 0, 500),
            'created_at' => now(),
        ]);
    }
}
