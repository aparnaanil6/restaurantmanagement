<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\MenuItem;
use App\Models\Table;
use App\Events\OrderStatusUpdated;

class AdminController extends Controller
{
    public function dashboard()
    {
        $today = today();

        // Core metrics
        $total_orders  = Order::whereDate('created_at', $today)->count();
        $revenue       = (float) Order::whereDate('created_at', $today)->sum('total');
        $active_orders = Order::whereIn('status', ['received', 'preparing', 'ready'])->count();

        // Hourly chart — 12 x 2-hour slots over 24h, returned as 0-100 percentages
        $hourlyRaw = \DB::table('orders')
            ->selectRaw('HOUR(created_at) as hr, COUNT(*) as cnt')
            ->where('created_at', '>=', \Carbon\Carbon::now()->subHours(24))
            ->groupBy('hr')
            ->pluck('cnt', 'hr')
            ->toArray();

        $slots = [];
        $labels = [];
        for ($i = 0; $i < 12; $i++) {
            $h = $i * 2;
            $slots[]  = ($hourlyRaw[$h] ?? 0) + ($hourlyRaw[($h + 1) % 24] ?? 0);
            $labels[] = str_pad($h, 2, '0', STR_PAD_LEFT) . ':00';
        }
        $max = max(array_merge($slots, [1]));
        $chart_data   = array_map(fn($v) => (int) round($v / $max * 100), $slots);
        $chart_labels = $labels;
        $chart_counts = $slots;

        // Trending dishes — top 5 by total quantity sold
        $trending_dishes = \DB::table('order_items')
            ->join('menu_items', 'order_items.menu_item_id', '=', 'menu_items.id')
            ->leftJoin('categories', 'menu_items.category_id', '=', 'categories.id')
            ->selectRaw('menu_items.name, categories.name as category, SUM(order_items.quantity) as total_sold, menu_items.price')
            ->groupBy('order_items.menu_item_id', 'menu_items.name', 'categories.name', 'menu_items.price')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();

        // Live kitchen — latest 5 orders in active statuses
        $live_orders = Order::with(['table', 'orderItems.menuItem'])
            ->whereIn('status', ['received', 'preparing'])
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn($o) => [
                'id'          => $o->id,
                'ref'         => '#' . str_pad($o->id, 4, '0', STR_PAD_LEFT),
                'table'       => $o->table ? 'Table ' . $o->table->table_number : 'Guest',
                'status'      => $o->status,
                'items'       => $o->orderItems->map(fn($oi) => $oi->menuItem->name ?? 'Item')->take(3)->values(),
                'items_count' => $o->orderItems->sum('quantity'),
                'elapsed'     => \Carbon\Carbon::parse($o->created_at)->diffForHumans(),
            ]);

        return Inertia::render('Admin/AdminDashboard', [
            'metrics' => [
                'total_orders'  => $total_orders,
                'revenue'       => $revenue,
                'active_orders' => $active_orders,
            ],
            'chart_data'      => $chart_data,
            'chart_labels'    => $chart_labels,
            'chart_counts'    => $chart_counts,
            'trending_dishes' => $trending_dishes,
            'live_orders'     => $live_orders,
        ]);
    }

    public function liveOrders(Request $request)
    {
        $liveOrders = Order::with(['table', 'orderItems.menuItem'])
            ->whereIn('status', ['received', 'preparing', 'ready'])
            ->latest()
            ->get();

        $query = Order::with(['table', 'orderItems.menuItem'])
            ->where('status', 'served');

        if ($request->has('search')) {
            $searchTerm = $request->search;
            // Search by order ID (e.g. #CC-8001 or just 1)
            if (preg_match('/#CC-8(\d+)/i', $searchTerm, $matches)) {
                $query->where('id', (int)$matches[1]);
            } else {
                $query->where('id', 'like', "%{$searchTerm}%");
            }
        }

        $pastOrders = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/LiveOrders', [
            'orders' => $liveOrders,
            'pastOrders' => $pastOrders,
            'filters' => $request->only(['search'])
        ]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:received,preparing,ready,served',
            'updated_at' => 'required|date'
        ]);

        if ($request->updated_at !== $order->updated_at->toISOString()) {
            return back()->withErrors(['conflict' => 'Order status has been updated by another user. Please refresh.']);
        }

        $order->update(['status' => $request->status]);

        if ($request->status === 'served' && $order->table) {
            $order->table->update(['status' => 'available']);
        }

        // Broadcast order status update to table and order channels
        OrderStatusUpdated::dispatch($order);

        return back();
    }

    public function menuManagement(Request $request)
    {
        $totalCount = MenuItem::count();
        $activeCount = MenuItem::where('availability', true)->count();
        $draftCount = MenuItem::where('availability', false)->count();
        $categoryCount = \App\Models\Category::count();

        $query = MenuItem::with('category')->latest();

        if ($request->has('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('name', $request->category);
            });
        }

        if ($request->has('search')) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('name', 'like', '%' . $searchTerm . '%')
                  ->orWhere('description', 'like', '%' . $searchTerm . '%');
            });
        }

        $menuItems = $query->paginate(10)->withQueryString();
        $categories = \App\Models\Category::all(); // Provide categories for the select dropdown in the Add Item modal

        $recentChanges = MenuItem::with('category')->latest('updated_at')->take(5)->get()->map(function ($item) {
            $type = $item->created_at == $item->updated_at ? 'New Entry' : ($item->availability ? 'Updated' : 'Draft / Unavailable');
            $color = $item->created_at == $item->updated_at ? 'bg-primary' : ($item->availability ? 'bg-tertiary' : 'bg-error');
            return [
                'type' => $type,
                'message' => "{$item->name} was " . strtolower($type),
                'time' => $item->updated_at->diffForHumans(),
                'color' => $color
            ];
        });

        return Inertia::render('Admin/MenuManagement', [
            'menuItems' => $menuItems,
            'categories' => $categories,
            'recentChanges' => $recentChanges,
            'stats' => [
                'totalCount' => $totalCount,
                'activeCount' => $activeCount,
                'draftCount' => $draftCount,
                'categoryCount' => $categoryCount
            ]
        ]);
    }

    public function tableManagement()
    {
        $tables = Table::orderBy('table_number')->get();

        $stats = [
            'total_capacity' => $tables->sum('capacity'),
            'available' => $tables->where('status', 'available')->count(),
            'occupied' => $tables->where('status', 'occupied')->count(),
            'cleaning' => $tables->where('status', 'cleaning')->count(),
            'total_tables' => $tables->count(),
        ];

        return Inertia::render('Admin/TableManagement', [
            'tables' => $tables,
            'stats' => $stats,
        ]);
    }

    public function createTable(Request $request)
    {
        $validated = $request->validate([
            'table_number' => 'required|string|max:10|unique:tables,table_number',
            'capacity' => 'required|integer|min:1|max:20',
            'status' => 'nullable|in:available,occupied,cleaning',
        ]);

        Table::create([
            'table_number' => strtoupper($validated['table_number']),
            'capacity' => $validated['capacity'],
            'status' => $validated['status'] ?? 'available',
        ]);

        return redirect()->route('admin.tables')->with('success', 'Table added successfully.');
    }

    public function updateTableStatus(Request $request, Table $table)
    {
        $validated = $request->validate([
            'status' => 'required|in:available,occupied,cleaning',
        ]);

        $table->update(['status' => $validated['status']]);

        return back();
    }

    public function settings()
    {
        return Inertia::render('Admin/Settings');
    }

    public function updateSettings(Request $request)
    {
        $validated = $request->validate([
            'restaurant_name' => 'required|string|max:255',
            'contact_email' => 'required|email|max:255',
            'phone_number' => 'nullable|string|max:20',
            'website' => 'nullable|url|max:255',
            'address' => 'required|string|max:500',
            'base_currency' => 'required|string',
            'tax_percentage' => 'required|numeric|min:0|max:100',
            'service_fee_percentage' => 'required|numeric|min:0|max:100',
            'timezone' => 'required|string',
            'operating_hours' => 'required|array',
        ]);

        foreach ($validated as $key => $value) {
            \App\Models\Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }

        return back()->with('success', 'Settings updated successfully.');
    }

    public function help()
    {
        return Inertia::render('Admin/Help');
    }

    public function getNotifications()
    {
        $assistance = Table::where('assistance_status', 'requested')
            ->orderByDesc('assistance_requested_at')
            ->get(['id', 'table_number', 'assistance_requested_at'])
            ->map(fn($t) => [
                'type' => 'assistance',
                'id' => $t->id,
                'table_number' => $t->table_number,
                'time' => optional($t->assistance_requested_at)->toISOString(),
                'title' => 'Assistance needed at Table ' . $t->table_number,
            ]);

        $orders = Order::where('status', 'received')
            ->where('created_at', '>=', now()->subHours(24))
            ->orderByDesc('created_at')
            ->limit(10)
            ->get(['id', 'table_id', 'created_at'])
            ->map(fn($o) => [
                'type' => 'order',
                'id' => $o->id,
                'table_number' => $o->table->table_number ?? '?',
                'time' => $o->created_at->toISOString(),
                'title' => 'New Order #' . str_pad($o->id, 4, '0', STR_PAD_LEFT),
            ]);

        return response()->json([
            'assistance' => $assistance,
            'orders' => $orders
        ]);
    }
}
