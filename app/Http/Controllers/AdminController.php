<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\MenuItem;
use App\Models\Table;

class AdminController extends Controller
{
    public function dashboard()
    {
        $totalOrders = Order::whereDate('created_at', today())->count();
        $totalRevenue = Order::whereDate('created_at', today())->sum('total');
        $activeOrders = Order::whereIn('status', ['received', 'preparing', 'ready'])->count();

        return Inertia::render('Admin/AdminDashboard', [
            'metrics' => [
                'totalOrders' => $totalOrders,
                'totalRevenue' => $totalRevenue,
                'activeOrders' => $activeOrders
            ]
        ]);
    }

    public function liveOrders()
    {
        $orders = Order::with(['table', 'orderItems.menuItem'])
                       ->whereIn('status', ['received', 'preparing', 'ready'])
                       ->latest()
                       ->get();
                       
        return Inertia::render('Admin/LiveOrders', ['orders' => $orders]);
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

        return back();
    }

    public function menuManagement()
    {
        $totalCount = MenuItem::count();
        $activeCount = MenuItem::where('availability', true)->count();
        $draftCount = MenuItem::where('availability', false)->count();
        $categoryCount = \App\Models\Category::count();

        $query = MenuItem::with('category')->latest();
        
        if (request()->has('category')) {
            $query->whereHas('category', function($q) {
                $q->where('name', request('category'));
            });
        }

        $menuItems = $query->paginate(10)->withQueryString();
        $categories = \App\Models\Category::all(); // Provide categories for the select dropdown in the Add Item modal

        $recentChanges = MenuItem::with('category')->latest('updated_at')->take(5)->get()->map(function($item) {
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

    public function help()
    {
        return Inertia::render('Admin/Help');
    }
}
