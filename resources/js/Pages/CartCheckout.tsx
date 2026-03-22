import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function CartCheckout() {
    // Example cart state for UI demonstration
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'Heirloom Tomato Salad',
            price: 18.50,
            quantity: 1,
            description: 'Burrata, basil oil, aged balsamic, sea salt flakes.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWnQFUrBVKSnZGAUVP0iQ7j8gc7l28gVX0Ty_V2fRqUzHQlOAwWj0wGT3IFiwSbf17wK6LnTm8SqOdMXZNxlmA0pyTAjMkIEpMbs2XZIPKu7eO8YGnsxdGTfQPVx0Sb4yy7Wf6h61xXiWQrh9fY20lZr9eJ4dYuBMXyOuiKBoXVw03JHRwM19P-24jG3BDZ8SZ-Az00xHC1wje9_HofGrVVuqF7XzsRDqDLmY0EEOX5WI9sUtJZgekbleR9aUkXApThgelJU-GKHc'
        },
        {
            id: 2,
            name: 'Wagyu Ribeye',
            price: 64.00,
            quantity: 1,
            description: 'Truffle butter mash, charred broccolini, red wine jus.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGt8CUarUwQbl6wnaYSfNaEiIx8pBOHHUUGiungn-UkHAuWqBfXw4y28HEX_LMeN1rrlyXvtRxG0xaMDOOVMxagCHqsOxrhCvpMIghtTMbvG8Ozi6CYNr1Ne4Lc2_EYjxU-Lkeu_9giSUJw5X-YT8JP9-dHPfhGvIln6jR0ildR6maOiDppHW7c6kWeKi2adhvopb7QEWxf9lcBkc6asn71B-zXOUOKxKSHd0ihNY45kxvKKviH148KQEisokvG1ojhPdBeuJeQco'
        }
    ]);

    const { data, setData, post, processing } = useForm({
        table_number: 'T01',
        items: cartItems,
        special_notes: '',
        total: 94.87
    });

    const updateQuantity = (id, change) => {
        setCartItems(items => items.map(item => {
            if (item.id === id) {
                return { ...item, quantity: Math.max(1, item.quantity + change) };
            }
            return item;
        }));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const serviceFee = subtotal * 0.10;
    const tax = subtotal * 0.05;
    const total = subtotal + serviceFee + tax;

    React.useEffect(() => {
        setData('total', total);
        setData('items', cartItems);
    }, [cartItems, total, setData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('order.store'));
    };

    return (
        <>
            <Head title="Cart & Checkout - Culinary Concierge" />
            <div className="bg-surface text-on-surface font-body min-h-screen">
                {/* TopNavBar */}
                <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-8">
                        <Link href={route('menu.index')} className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5] font-['Plus_Jakarta_Sans'] tracking-tight">Culinary Concierge</Link>
                    </div>
                </header>

                <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left Column: Cart Content */}
                        <div className="lg:col-span-8 space-y-12">
                            <section>
                                <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-8">Review Order</h2>
                                <div className="space-y-6">
                                    {cartItems.map(item => (
                                        <div key={item.id} className="bg-surface-container-lowest p-6 rounded-xl flex gap-6 items-center group transition-all hover:bg-primary-container/10">
                                            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-headline text-xl font-bold">{item.name}</h3>
                                                    <span className="font-headline text-lg font-bold text-primary">${item.price.toFixed(2)}</span>
                                                </div>
                                                <p className="text-on-surface-variant text-sm mt-1 mb-4">{item.description}</p>
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1 gap-4">
                                                        <button type="button" onClick={() => updateQuantity(item.id, -1)} className="material-symbols-outlined text-sm hover:text-primary">remove</button>
                                                        <span className="font-bold text-sm">{item.quantity}</span>
                                                        <button type="button" onClick={() => updateQuantity(item.id, 1)} className="material-symbols-outlined text-sm hover:text-primary">add</button>
                                                    </div>
                                                    <button type="button" onClick={() => setCartItems(items => items.filter(i => i.id !== item.id))} className="flex items-center gap-1 text-error text-xs font-semibold uppercase tracking-wider hover:opacity-70">
                                                        <span className="material-symbols-outlined text-sm">delete</span>
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Special Instructions */}
                            <section className="space-y-4">
                                <label className="font-headline text-lg font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined">edit_note</span>
                                    Special Instructions
                                </label>
                                <textarea 
                                    className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 min-h-[120px] font-body text-on-surface-variant" 
                                    placeholder="Allergies, seating preferences, or specific preparation requests..."
                                    value={data.special_notes}
                                    onChange={e => setData('special_notes', e.target.value)}
                                ></textarea>
                            </section>
                        </div>

                        {/* Right Column: Checkout Sidebar */}
                        <div className="lg:col-span-4">
                            <div className="bg-surface-container-low rounded-3xl p-8 sticky top-28 space-y-8">
                                {/* Price Breakdown */}
                                <div className="space-y-4 border-t border-outline-variant/10 pt-6">
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Service Fee (10%)</span>
                                        <span>${serviceFee.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-on-surface-variant">
                                        <span>Tax (5%)</span>
                                        <span>${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-2xl font-black font-headline pt-4">
                                        <span>Total</span>
                                        <span className="text-primary">${total.toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* CTA */}
                                <button type="submit" disabled={processing || cartItems.length === 0} className="w-full bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-on-primary-fixed font-headline font-extrabold text-lg py-5 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-transform disabled:opacity-50">
                                    {processing ? 'Processing...' : 'Place Order'}
                                </button>
                                <p className="text-center text-xs text-on-surface-variant uppercase tracking-widest font-semibold">
                                    Secured by Culinary Concierge
                                </p>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
        </>
    );
}
