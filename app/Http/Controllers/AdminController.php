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

        $menuItems = MenuItem::with('category')->latest()->paginate(10);
        $categories = \App\Models\Category::all(); // Provide categories for the select dropdown in the Add Item modal

        return Inertia::render('Admin/MenuManagement', [
            'menuItems' => $menuItems,
            'categories' => $categories,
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
        $tables = Table::all();
        return Inertia::render('Admin/TableManagement', ['tables' => $tables]);
    }

    public function settings()
    {
        return Inertia::render('Admin/Settings');
    }
}
