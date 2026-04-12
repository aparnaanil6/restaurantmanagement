<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\PaymentIntent;
use App\Models\MenuItem;
class StripeController extends Controller
{
    public function __construct()
    {
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    public function createPaymentIntent(Request $request)
    {
        try {
            $validated = $request->validate([
                'items' => 'required|array|min:1',
                'items.*.id' => 'required|exists:menu_items,id',
                'items.*.quantity' => 'required|integer|min:1',
                'email' => 'nullable|email',
                'table_number' => 'required|string',
            ]);

            $itemIds = collect($validated['items'])->pluck('id');
            $dbItems = MenuItem::whereIn('id', $itemIds)->get();

            $subtotal = 0;
            foreach ($validated['items'] as $itemData) {
                $item = $dbItems->firstWhere('id', $itemData['id']);
                if ($item) {
                    $subtotal += $item->price * $itemData['quantity'];
                }
            }

            $serviceFeeMultiplier = \App\Models\Setting::getVal('service_fee_percentage', 10) / 100;
            $taxMultiplier = \App\Models\Setting::getVal('tax_percentage', 5) / 100;

            $serviceFee = $subtotal * $serviceFeeMultiplier;
            $tax = $subtotal * $taxMultiplier;
            $total = $subtotal + $serviceFee + $tax;

            $paymentIntentData = [
                'amount' => (int) round($total * 100),
                'currency' => 'aud',
                'metadata' => [
                    'table_number' => $validated['table_number'],
                ],
            ];

            if (!empty($validated['email'])) {
                $paymentIntentData['receipt_email'] = $validated['email'];
            }

            $paymentIntent = PaymentIntent::create($paymentIntentData);

            return response()->json([
                'client_secret' => $paymentIntent->client_secret,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
            ], 400);
        }
    }
}
