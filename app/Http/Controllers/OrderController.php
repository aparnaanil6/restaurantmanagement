<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Table;
use App\Models\User;
use App\Models\MenuItem;
use App\Mail\OrderReceipt;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    public function cart()
    {
        return Inertia::render('CartCheckout');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'table_number' => 'required|string|max:10',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'special_notes' => 'nullable|string|max:500',
            'total' => 'required|numeric',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'payment_method' => 'required|in:counter,card',
        ]);

        DB::beginTransaction();
        try {
            $table = Table::firstOrCreate(['table_number' => $validated['table_number']], ['capacity' => 4, 'status' => 'occupied']);
            $table->status = 'occupied';
            $table->save();

            $items = MenuItem::whereIn('id', collect($validated['items'])->pluck('id'))->get();
            $estimatedTime = $items->max('estimated_time') ?? 15;

            $order = Order::create([
                'table_id' => $table->id,
                'user_id' => Auth::id(),
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'payment_method' => $validated['payment_method'],
                'status' => 'received',
                'total' => $validated['total'],
                'special_notes' => $validated['special_notes'] ?? null,
                'estimated_time' => $estimatedTime
            ]);

            foreach ($validated['items'] as $item) {
                $order->orderItems()->create([
                    'menu_item_id' => $item['id'],
                    'quantity' => $item['quantity']
                ]);
            }

            try {
                Mail::to($order->email)->send(new OrderReceipt($order));
            } catch (\Exception $e) {
                \Log::error('Mail failed: ' . $e->getMessage());
            }

            DB::commit();
            return redirect()->route('order.show', $order);
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }
    }

    public function show(Order $order)
    {
        $order->load(['orderItems.menuItem', 'table']);
        return Inertia::render('OrderTracking', [
            'order' => $order
        ]);
    }

    public function registerAndClaim(Request $request, Order $order)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|confirmed|min:8',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'customer',
        ]);

        Auth::login($user);

        // Claim the existing guest order by linking the user ID, so they can track it in their history.
        $order->user_id = $user->id;
        $order->save();

        return redirect()->back();
    }
}
