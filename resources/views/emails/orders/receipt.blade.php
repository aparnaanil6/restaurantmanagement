<x-mail::message>
# Order Receipt (#{{ $order->id }})

Thank you for your order at Toddy & Co.!

We have received your order and are preparing it now. Your estimated completion time is **{{ $order->estimated_time }} minutes**.

### Order Details
**Table:** {{ $order->table->table_number ?? 'Takeout' }}  
**Payment Method:** {{ $order->payment_method === 'counter' ? 'Pay at Counter' : 'Card' }}

### Items Ordered:
<x-mail::table>
| Item       | Quantity         | Price  |
| :--------- | :------------- | --------:|
@foreach($items as $item)
| {{ $item->menuItem->name }} | {{ $item->quantity }} x ${{ number_format($item->menuItem->price, 2) }} | ${{ number_format($item->quantity * $item->menuItem->price, 2) }} |
@endforeach
</x-mail::table>

**Total: ${{ number_format($order->total, 2) }}**

@if($order->special_notes)
**Notes:** {{ $order->special_notes }}
@endif

You can track your order live:
<x-mail::button :url="route('order.tracking', $order->id)">
Track Order
</x-mail::button>

Thanks,<br>
Toddy & Co.
</x-mail::message>
