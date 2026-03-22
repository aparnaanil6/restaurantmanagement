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

        return Inertia::render('AdminDashboard', [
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
                       
        return Inertia::render('LiveOrders', ['orders' => $orders]);
    }

    public function menuManagement()
    {
        $menuItems = MenuItem::with('category')->get();
        return Inertia::render('MenuManagement', ['menuItems' => $menuItems]);
    }

    public function tableManagement()
    {
        $tables = Table::all();
        return Inertia::render('TableManagement', ['tables' => $tables]);
    }

    public function settings()
    {
        return Inertia::render('Settings');
    }
}
