<?php

namespace App\Http\Middleware;

use App\Models\Table;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $settingsRaw = \App\Models\Setting::all();
        $settings = $settingsRaw->pluck('value', 'key')->toArray();

        // Default mappings in case the DB is fresh
        $defaultSettings = [
            'restaurant_name' => 'Toddy & Co',
            'contact_email' => 'projecttoddy@gmail.com',
            'phone_number' => '089 255 3656',
            'website' => 'https://www.toddyandco.com.au',
            'address' => 'Unit 1/15 Great Eastern Hwy, Bellevue WA 6056',
            'base_currency' => 'AUD',
            'tax_percentage' => '5',
            'service_fee_percentage' => '10',
            'timezone' => 'Australia/Perth',
            'operating_hours' => [
                ['days' => 'Mon - Fri', 'hours' => '4:30 PM – 9:00 PM', 'status' => 'open'],
                ['days' => 'Saturday', 'hours' => '4:30 PM – 9:30 PM', 'status' => 'open'],
                ['days' => 'Sunday', 'hours' => '12:00 PM – 2:30 PM & 4:30 PM – 9:00 PM', 'status' => 'open'],
                ['days' => 'Tuesday', 'hours' => 'Closed', 'status' => 'closed'],
            ],
        ];

        $assistanceRequests = [];

        if ($request->user()) {
            $assistanceRequests = Table::where('assistance_status', 'requested')
                ->orderByDesc('assistance_requested_at')
                ->get()
                ->map(function ($table) {
                    return [
                        'id' => $table->id,
                        'table_number' => $table->table_number,
                        'assistance_requested_at' => optional($table->assistance_requested_at)->toISOString(),
                    ];
                });
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'global_settings' => array_merge($defaultSettings, $settings),
            'assistance_requests' => $assistanceRequests,
        ];
    }
}
