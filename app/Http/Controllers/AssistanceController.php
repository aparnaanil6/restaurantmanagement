<?php

namespace App\Http\Controllers;

use App\Events\AssistanceRequested;
use App\Events\AssistanceConfirmed;
use App\Models\Table;

class AssistanceController extends Controller
{
    public function requestAssistance($table)
    {
        $table = strtoupper($table);
        $tableRecord = Table::where('table_number', $table)->firstOrFail();

        $tableRecord->update([
            'assistance_status' => 'requested',
            'assistance_requested_at' => now(),
        ]);

        // Broadcast assistance request to admin channel
        AssistanceRequested::dispatch($tableRecord);

        return response()->json([
            'assistance_status' => $tableRecord->assistance_status,
            'assistance_requested_at' => optional($tableRecord->assistance_requested_at)->toISOString(),
        ]);
    }

    public function assistanceStatus($table)
    {
        $table = strtoupper($table);
        $tableRecord = Table::where('table_number', $table)->firstOrFail();

        return response()->json([
            'assistance_status' => $tableRecord->assistance_status,
            'assistance_requested_at' => optional($tableRecord->assistance_requested_at)->toISOString(),
        ]);
    }

    public function resetAssistance($table)
    {
        $table = strtoupper($table);
        $tableRecord = Table::where('table_number', $table)->firstOrFail();

        $tableRecord->update([
            'assistance_status' => 'none',
            'assistance_requested_at' => null,
        ]);

        return response()->json([
            'assistance_status' => $tableRecord->assistance_status,
        ]);
    }

    public function acknowledgeAssistance(Table $table)
    {
        // Mark as handled - set to none so user button re-enables
        $table->update([
            'assistance_status' => 'none',
            'assistance_requested_at' => null,
        ]);

        // Broadcast confirmation to user's private channel
        AssistanceConfirmed::dispatch($table);

        // Return back to trigger Inertia re-render with updated assistance_requests
        return back();
    }

    public function listRequests()
    {
        $requests = Table::where('assistance_status', 'requested')
            ->orderByDesc('assistance_requested_at')
            ->get(['id', 'table_number', 'assistance_requested_at']);

        return response()->json($requests->map(function ($table) {
            return [
                'id' => $table->id,
                'table_number' => $table->table_number,
                'assistance_requested_at' => optional($table->assistance_requested_at)->toISOString(),
            ];
        }));
    }
}
