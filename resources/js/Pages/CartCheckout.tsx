import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

// localStorage cart helpers
const CART_KEY = 'toddy_cart';

function getCart(): any[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
        return [];
    }
}

function saveCart(cart: any[]) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
}

export default function CartCheckout() {
    const { auth } = usePage().props as any;
    const [cartItems, setCartItems] = useState<any[]>([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        setCartItems(getCart());
    }, []);

    const { data, setData, post, processing, errors } = useForm({
        table_number: '',
        items: [] as any[],
        special_notes: '',
        total: 0,
        email: auth?.user?.email || '',
        phone: '',
        payment_method: 'counter'
    });

    useEffect(() => {
        const saved = typeof window !== 'undefined' ? localStorage.getItem('table_number') : null;
        setData('table_number', saved || 'T01');
    }, []);

    const updateQuantity = (id: number, change: number) => {
        const updated = cartItems.map(item => {
            if (item.id === id) {
                return { ...item, quantity: Math.max(1, item.quantity + change) };
            }
            return item;
        });
        setCartItems(updated);
        saveCart(updated);
    };

    const removeItem = (id: number) => {
        const updated = cartItems.filter(i => i.id !== id);
        setCartItems(updated);
        saveCart(updated);
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const serviceFee = subtotal * 0.10;
    const tax = subtotal * 0.05;
    const total = subtotal + serviceFee + tax;

    useEffect(() => {
        setData('total', total);
        setData('items', cartItems);
    }, [cartItems, total]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('order.store'), {
            onSuccess: () => {
                // Clear cart after successful order
                localStorage.removeItem(CART_KEY);
                window.dispatchEvent(new Event('cart-updated'));
            }
        });
    };

    return (
        <>
            <Head title="Cart & Checkout - Toddy & Co" />
            <div className="bg-surface text-on-surface font-body min-h-screen">
                {/* TopNavBar */}
                <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-8">
                        <Link href={route('menu.index')} className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5] font-['Plus_Jakarta_Sans'] tracking-tight">Toddy & Co</Link>
                    </div>
                    <Link href={route('menu.index', { table: data.table_number || 'T01' })} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold">
                        <span className="material-symbols-outlined text-base">arrow_back</span>
                        Back to Menu
                    </Link>
                </header>

                <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
                    {cartItems.length === 0 ? (
                        /* Empty Cart State */
                        <div className="flex flex-col items-center justify-center py-24 text-center">
                            <span className="material-symbols-outlined text-7xl text-on-surface-variant/20 mb-6">shopping_cart</span>
                            <h2 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface mb-3">Your cart is empty</h2>
                            <p className="text-on-surface-variant mb-8 max-w-sm">Browse our menu and add some delicious items to get started.</p>
                            <Link href={route('menu.index')} className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-headline font-extrabold text-sm active:scale-95 transition-transform flex items-center gap-2">
                                Browse Menu
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* Left Column: Cart Content */}
                            <div className="lg:col-span-8 space-y-12">
                                <section>
                                    <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface mb-8">Review Order</h2>
                                    <div className="space-y-6">
                                        {cartItems.map(item => (
                                            <div key={item.id} className="bg-surface-container-lowest p-6 rounded-xl flex gap-6 items-center group transition-all hover:bg-primary-container/10">
                                                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                                    {item.image_path ? (
                                                        <img src={item.image_path} alt={item.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full bg-surface-container flex items-center justify-center">
                                                            <span className="material-symbols-outlined text-on-surface-variant/30">restaurant</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-grow">
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-headline text-xl font-bold">{item.name}</h3>
                                                        <span className="font-headline text-lg font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                                                    </div>
                                                    <p className="text-on-surface-variant text-sm mt-1 mb-4">{item.description}</p>
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1 gap-4">
                                                            <button type="button" onClick={() => updateQuantity(item.id, -1)} className="material-symbols-outlined text-sm hover:text-primary">remove</button>
                                                            <span className="font-bold text-sm">{item.quantity}</span>
                                                            <button type="button" onClick={() => updateQuantity(item.id, 1)} className="material-symbols-outlined text-sm hover:text-primary">add</button>
                                                        </div>
                                                        <button type="button" onClick={() => removeItem(item.id)} className="flex items-center gap-1 text-error text-xs font-semibold uppercase tracking-wider hover:opacity-70">
                                                            <span className="material-symbols-outlined text-sm">delete</span>
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Table Info */}
                                <section className="space-y-6">
                                    <h2 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface">Table Info</h2>
                                    <div>
                                        <label className="block text-sm font-bold text-on-surface mb-2">Table Number</label>
                                        <input
                                            value={data.table_number}
                                            onChange={e => {
                                                setData('table_number', e.target.value.toUpperCase());
                                                if (typeof window !== 'undefined') localStorage.setItem('table_number', e.target.value.toUpperCase());
                                            }}
                                            className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 text-sm font-body text-on-surface"
                                            required
                                        />
                                        {errors.table_number && <p className="text-xs text-error mt-1">{errors.table_number}</p>}
                                    </div>
                                </section>

                                {/* Contact & Payment */}
                                <section className="space-y-6">
                                    <h2 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface">Details & Payment</h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-on-surface mb-2">Email Address *</label>
                                            <input 
                                                type="email" 
                                                required
                                                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 text-sm font-body text-on-surface" 
                                                placeholder="receipts@example.com"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                            />
                                            {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-on-surface mb-2">Phone Number (Optional)</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 text-sm font-body text-on-surface" 
                                                placeholder="0412 345 678"
                                                value={data.phone}
                                                onChange={e => setData('phone', e.target.value)}
                                            />
                                            {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="block text-sm font-bold text-on-surface">Payment Method</label>
                                        <div className="flex gap-4">
                                            <label className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.payment_method === 'counter' ? 'border-primary bg-primary-container/10' : 'border-surface-container hover:bg-surface-container-low bg-surface-container-lowest'}`}>
                                                <input 
                                                    type="radio" 
                                                    name="payment_method" 
                                                    value="counter" 
                                                    className="sr-only"
                                                    checked={data.payment_method === 'counter'}
                                                    onChange={() => setData('payment_method', 'counter')}
                                                />
                                                <span className={`material-symbols-outlined ${data.payment_method === 'counter' ? 'text-primary' : 'text-on-surface-variant'}`}>point_of_sale</span>
                                                <span className="font-bold text-sm">Pay at Counter</span>
                                            </label>
                                            <label className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.payment_method === 'card' ? 'border-primary bg-primary-container/10' : 'border-surface-container hover:bg-surface-container-low bg-surface-container-lowest'}`}>
                                                <input 
                                                    type="radio" 
                                                    name="payment_method" 
                                                    value="card" 
                                                    className="sr-only"
                                                    checked={data.payment_method === 'card'}
                                                    onChange={() => setData('payment_method', 'card')}
                                                />
                                                <span className={`material-symbols-outlined ${data.payment_method === 'card' ? 'text-primary' : 'text-on-surface-variant'}`}>credit_card</span>
                                                <span className="font-bold text-sm">Pay by Card</span>
                                            </label>
                                        </div>
                                        {errors.payment_method && <p className="text-xs text-error mt-1">{errors.payment_method}</p>}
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
                                    {/* Restaurant Info */}
                                    <div className="space-y-4">
                                        <h3 className="font-headline text-lg font-bold flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">storefront</span>
                                            Toddy & Co.
                                        </h3>
                                        <p className="text-on-surface-variant text-sm leading-relaxed">Inspired by the heart of Indian cuisine but not limited by tradition. Modern, creative, and made for all.</p>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex items-start gap-3 text-on-surface-variant">
                                                <span className="material-symbols-outlined text-base mt-0.5 text-primary">location_on</span>
                                                <a href="https://maps.app.goo.gl/g8UJ4cfsp7NMDNbe6" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors underline-offset-2 hover:underline">Unit 1/15 Great Eastern Hwy, Bellevue WA 6056</a>
                                            </div>
                                            <div className="flex items-center gap-3 text-on-surface-variant">
                                                <span className="material-symbols-outlined text-base text-primary">call</span>
                                                <a href="tel:0892553656" className="hover:text-primary transition-colors">089 255 3656</a>
                                            </div>
                                            <div className="flex items-center gap-3 text-on-surface-variant">
                                                <span className="material-symbols-outlined text-base text-primary">takeout_dining</span>
                                                <a href="tel:0417538542" className="hover:text-primary transition-colors">0417 538 542 <span className="text-xs opacity-60">(Take Out)</span></a>
                                            </div>
                                            <div className="flex items-center gap-3 text-on-surface-variant">
                                                <span className="material-symbols-outlined text-base text-primary">mail</span>
                                                <a href="mailto:projecttoddy@gmail.com" className="hover:text-primary transition-colors">projecttoddy@gmail.com</a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Opening Hours */}
                                    <div className="space-y-3 border-t border-outline-variant/10 pt-6">
                                        <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base text-primary">schedule</span>
                                            Opening Hours
                                        </h4>
                                        <div className="grid grid-cols-2 gap-y-2 text-sm">
                                            <span className="text-on-surface font-medium">Monday</span>
                                            <span className="text-on-surface-variant text-right">4:30 PM – 9:00 PM</span>
                                            <span className="text-on-surface font-medium">Tuesday</span>
                                            <span className="text-on-surface-variant text-right text-error/70">Closed</span>
                                            <span className="text-on-surface font-medium">Wednesday</span>
                                            <span className="text-on-surface-variant text-right">4:30 PM – 9:00 PM</span>
                                            <span className="text-on-surface font-medium">Thursday</span>
                                            <span className="text-on-surface-variant text-right">4:30 PM – 9:00 PM</span>
                                            <span className="text-on-surface font-medium">Friday</span>
                                            <span className="text-on-surface-variant text-right">4:30 PM – 9:30 PM</span>
                                            <span className="text-on-surface font-medium">Saturday</span>
                                            <span className="text-on-surface-variant text-right">4:30 PM – 9:30 PM</span>
                                            <span className="text-on-surface font-medium">Sunday</span>
                                            <span className="text-on-surface-variant text-right">12:00 PM – 2:30 PM<br/>& 4:30 PM – 9:00 PM</span>
                                        </div>
                                    </div>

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
                                        Secured by Toddy & Co.
                                    </p>
                                </div>
                            </div>
                        </form>
                    )}
                </main>
            </div>
        </>
    );
}
