<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Table;

class OrderController extends Controller
{
    public function cart()
    {
        return Inertia::render('CartCheckout');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'table_number' => 'required|string',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'special_notes' => 'nullable|string',
            'total' => 'required|numeric'
        ]);

        $table = Table::firstOrCreate(['table_number' => $validated['table_number']]);

        $order = Order::create([
            'table_id' => $table->id,
            'status' => 'received',
            'total' => $validated['total'],
            'special_notes' => $validated['special_notes'] ?? null
        ]);

        foreach ($validated['items'] as $item) {
            $order->orderItems()->create([
                'menu_item_id' => $item['id'],
                'quantity' => $item['quantity']
            ]);
        }

        return redirect()->route('order.show', $order);
    }

    public function show(Order $order)
    {
        $order->load(['orderItems.menuItem', 'table']);
        return Inertia::render('OrderTracking', [
            'order' => $order
        ]);
    }
}
