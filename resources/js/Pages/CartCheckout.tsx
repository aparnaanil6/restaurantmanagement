import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import StripePaymentWrapper from './StripePaymentWrapper';

// localStorage cart helpers
const CART_KEY = 'toddy_cart';

const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
let stripePromise: any = null;
try {
    if (stripeKey && typeof stripeKey === 'string' && stripeKey.length > 0) {
        stripePromise = loadStripe(stripeKey);
    }
} catch (e) {
    console.error("Failed to load Stripe:", e);
}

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

//   Stripe Card Form Component
function CheckoutForm({ cartItems, updateQuantity, removeItem, auth, global_settings }: any) {
    const { data, setData, post, processing, errors } = useForm({
        table_number: '',
        items: [] as any[],
        special_notes: '',
        total: 0,
        email: auth?.user?.email || '',
        phone: '',
        payment_method: 'counter'
    });

    const [clientSecret, setClientSecret] = useState('');
    const [fetchingSecret, setFetchingSecret] = useState(false);
    const [intentError, setIntentError] = useState('');

    useEffect(() => {
        const saved = typeof window !== 'undefined' ? localStorage.getItem('table_number') : null;
        setData('table_number', saved || 'T01');
    }, []);

    const subtotal = cartItems.reduce((acc: any, item: any) => acc + (item.price * item.quantity), 0);
    const serviceFeePercent = parseFloat(global_settings?.service_fee_percentage || '10') / 100;
    const taxPercent = parseFloat(global_settings?.tax_percentage || '5') / 100;
    
    const serviceFee = subtotal * serviceFeePercent;
    const tax = subtotal * taxPercent;
    const total = subtotal + serviceFee + tax;

    useEffect(() => {
        setData('total', total);
        setData('items', cartItems);
    }, [cartItems, total]);

    useEffect(() => {
        if (data.payment_method === 'card' && data.items.length > 0) {
            setFetchingSecret(true);
            setIntentError('');
            axios.post('/api/create-payment-intent', {
                items: data.items,
                email: data.email,
                table_number: data.table_number
            }).then((res) => {
                setClientSecret(res.data.client_secret);
            }).catch((err) => {
                setIntentError(err.response?.data?.error || 'Failed to initialize payment gateway.');
            }).finally(() => {
                setFetchingSecret(false);
            });
        }
    }, [data.payment_method, total]);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        if (data.payment_method === 'counter') {
            // Pay at counter - submit directly
            post(route('order.store'), {
                onSuccess: () => {
                    localStorage.removeItem(CART_KEY);
                    window.dispatchEvent(new Event('cart-updated'));
                }
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Cart Content */}
            <div className="lg:col-span-8 space-y-12">
                <section>
                    <h2 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface mb-6">Review Order</h2>
                    <div className="space-y-6">
                        {cartItems.map(item => (
                            <div key={item.id} className="bg-surface-container-lowest p-4 rounded-xl flex gap-4 items-center group transition-all hover:bg-primary-container/10">
                                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                    {item.image_path ? (
                                        <img src={item.image_path} alt={item.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-surface-container flex items-center justify-center">
                                            <span className="material-symbols-outlined text-on-surface-variant/30 text-lg">restaurant</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-headline text-lg font-bold">{item.name}</h3>
                                        <span className="font-headline text-base font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                    <p className="text-on-surface-variant text-xs mt-0.5 mb-3">{item.description}</p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center bg-surface-container-low rounded-full px-2.5 py-0.5 gap-3">
                                            <button type="button" onClick={() => updateQuantity(item.id, -1)} className="material-symbols-outlined text-xs hover:text-primary">remove</button>
                                            <span className="font-bold text-xs">{item.quantity}</span>
                                            <button type="button" onClick={() => updateQuantity(item.id, 1)} className="material-symbols-outlined text-xs hover:text-primary">add</button>
                                        </div>
                                        <button type="button" onClick={() => removeItem(item.id)} className="flex items-center gap-1 text-error text-[10px] font-semibold uppercase tracking-wider hover:opacity-70">
                                            <span className="material-symbols-outlined text-xs">delete</span>
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Table Info */}
                <section className="space-y-4">
                    <h2 className="font-headline text-lg font-extrabold tracking-tight text-on-surface">Table Info</h2>
                    <div>
                        <label className="block text-sm font-bold text-on-surface mb-2">Table Number</label>
                        <input
                            value={data.table_number}
                            readOnly
                            className="w-full bg-surface-container-low border-none rounded-xl p-3 opacity-70 cursor-not-allowed text-xs font-body text-on-surface"
                            required
                        />
                        {errors.table_number && <p className="text-xs text-error mt-1">{errors.table_number}</p>}
                    </div>
                </section>

                {/* Contact & Payment */}
                <section className="space-y-4">
                    <h2 className="font-headline text-lg font-extrabold tracking-tight text-on-surface">Details & Payment</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-on-surface mb-2">Email Address *</label>
                            <input 
                                type="email" 
                                required
                                className="w-full bg-surface-container-low border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 text-xs font-body text-on-surface" 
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
                                className="w-full bg-surface-container-low border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 text-xs font-body text-on-surface" 
                                placeholder="0412 345 678"
                                value={data.phone}
                                onChange={e => setData('phone', e.target.value)}
                            />
                            {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="block text-sm font-bold text-on-surface">Payment Method</label>
                        <div className="flex gap-3">
                            <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${data.payment_method === 'counter' ? 'border-primary bg-primary-container/10' : 'border-surface-container hover:bg-surface-container-low bg-surface-container-lowest'}`}>
                                <input 
                                    type="radio" 
                                    name="payment_method" 
                                    value="counter" 
                                    className="sr-only"
                                    checked={data.payment_method === 'counter'}
                                    onChange={() => {
                                        setData('payment_method', 'counter');
                                    }}
                                />
                                <span className={`material-symbols-outlined text-base ${data.payment_method === 'counter' ? 'text-primary' : 'text-on-surface-variant'}`}>point_of_sale</span>
                                <span className="font-bold text-xs">Pay at Counter</span>
                            </label>
                            <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${data.payment_method === 'card' ? 'border-primary bg-primary-container/10' : 'border-surface-container hover:bg-surface-container-low bg-surface-container-lowest'}`}>
                                <input 
                                    type="radio" 
                                    name="payment_method" 
                                    value="card" 
                                    className="sr-only"
                                    checked={data.payment_method === 'card'}
                                    onChange={() => {
                                        setData('payment_method', 'card');
                                    }}
                                />
                                <span className={`material-symbols-outlined text-base ${data.payment_method === 'card' ? 'text-primary' : 'text-on-surface-variant'}`}>credit_card</span>
                                <span className="font-bold text-xs">Pay by Card</span>
                            </label>
                        </div>
                        {errors.payment_method && <p className="text-xs text-error mt-1">{errors.payment_method}</p>}
                    </div>

                    {/* Stripe Card Element - Show only when card payment is selected */}
                    {data.payment_method === 'card' && (
                        intentError ? (
                            <div className="mt-6 p-4 rounded-xl bg-error/10 border border-error/20 w-full">
                                <p className="text-sm text-error font-bold mb-1">Configuration Error</p>
                                <p className="text-xs text-error/80">{intentError}</p>
                            </div>
                        ) : fetchingSecret ? (
                            <div className="flex animate-Pulse space-x-4 mt-6">
                                <div className="flex-1 space-y-6 py-1">
                                    <div className="h-2 bg-surface-container rounded"></div>
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="h-2 bg-surface-container rounded col-span-2"></div>
                                            <div className="h-2 bg-surface-container rounded col-span-1"></div>
                                        </div>
                                        <div className="h-2 bg-surface-container rounded"></div>
                                    </div>
                                </div>
                            </div>
                        ) : clientSecret ? (
                            stripePromise ? (
                                <StripePaymentWrapper 
                                    clientSecret={clientSecret} 
                                    stripePromise={stripePromise} 
                                    data={data} 
                                    total={total} 
                                />
                            ) : (
                                <div className="mt-6 p-4 rounded-xl bg-error/10 border border-error/20 w-full">
                                    <p className="text-sm text-error font-bold mb-1">Configuration Error</p>
                                    <p className="text-xs text-error/80">Stripe Public Key (VITE_STRIPE_PUBLIC_KEY) is missing or invalid in .env!</p>
                                </div>
                            )
                        ) : null
                    )}
                </section>

                {/* Special Instructions */}
                <section className="space-y-4">
                    <label className="font-headline text-lg font-bold flex items-center gap-2">
                        <span className="material-symbols-outlined">edit_note</span>
                        Special Instructions
                    </label>
                    <textarea 
                        className="w-full bg-surface-container-low border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 min-h-[100px] text-xs font-body text-on-surface-variant" 
                        placeholder="Allergies, seating preferences, or specific preparation requests..."
                        value={data.special_notes}
                        onChange={e => setData('special_notes', e.target.value)}
                    ></textarea>
                </section>
            </div>

            {/* Right Column: Checkout Sidebar */}
            <div className="lg:col-span-4">
                <div className="bg-surface-container-low rounded-3xl p-6 sticky top-28 space-y-6">
                    {/* Restaurant Info */}
                    <div className="space-y-4">
                        <h3 className="font-headline text-lg font-bold flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">storefront</span>
                            {global_settings?.restaurant_name || 'Toddy & Co.'}
                        </h3>
                        <p className="text-on-surface-variant text-sm leading-relaxed">Inspired by the heart of Indian cuisine but not limited by tradition. Modern, creative, and made for all.</p>
                        <div className="space-y-3 text-sm">
                            {(global_settings?.address) && (
                                <div className="flex items-start gap-3 text-on-surface-variant">
                                    <span className="material-symbols-outlined text-base mt-0.5 text-primary">location_on</span>
                                    <span className="hover:text-primary transition-colors">{global_settings.address}</span>
                                </div>
                            )}
                            {(global_settings?.phone_number) && (
                                <div className="flex items-center gap-3 text-on-surface-variant">
                                    <span className="material-symbols-outlined text-base text-primary">call</span>
                                    <a href={`tel:${global_settings.phone_number.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">{global_settings.phone_number}</a>
                                </div>
                            )}
                            {(global_settings?.contact_email) && (
                                <div className="flex items-center gap-3 text-on-surface-variant">
                                    <span className="material-symbols-outlined text-base text-primary">mail</span>
                                    <a href={`mailto:${global_settings.contact_email}`} className="hover:text-primary transition-colors">{global_settings.contact_email}</a>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Opening Hours */}
                    {global_settings?.operating_hours && global_settings.operating_hours.length > 0 && (
                        <div className="space-y-3 border-t border-outline-variant/10 pt-6">
                            <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-2">
                                <span className="material-symbols-outlined text-base text-primary">schedule</span>
                                Opening Hours
                            </h4>
                            <div className="grid grid-cols-2 gap-y-2 text-sm">
                                {global_settings.operating_hours.map((oh: any, index: number) => (
                                    <React.Fragment key={index}>
                                        <span className="text-on-surface font-medium">{oh.days}</span>
                                        <span className={`text-right ${oh.status === 'closed' ? 'text-error/70' : 'text-on-surface-variant'}`}>{oh.hours}</span>
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Price Breakdown */}
                    <div className="space-y-4 border-t border-outline-variant/10 pt-6">
                        <div className="flex justify-between text-on-surface-variant">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-on-surface-variant">
                            <span>Service Fee ({global_settings?.service_fee_percentage || '10'}%)</span>
                            <span>${serviceFee.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-on-surface-variant">
                            <span>Tax ({global_settings?.tax_percentage || '5'}%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-2xl font-black font-headline pt-4">
                            <span>Total</span>
                            <span className="text-primary">${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* CTA */}
                    <div id="checkout-cta-container">
                        {data.payment_method === 'counter' && (
                            <>
                                <button type="submit" disabled={processing || cartItems.length === 0} className="w-full bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-on-primary-fixed font-headline font-extrabold text-lg py-5 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-transform disabled:opacity-50">
                                    {processing ? 'Processing...' : `Place Order`}
                                </button>
                                <p className="text-center text-xs text-on-surface-variant uppercase tracking-widest font-semibold mt-4">
                                    Secured by {global_settings?.restaurant_name || 'Toddy & Co.'}
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
}

const subtotal = 0; // Will be calculated in component
const serviceFee = 0;
const tax = 0;

// Main Cart Checkout Component
export default function CartCheckout() {
    const { auth, global_settings } = usePage().props as any;
    const [cartItems, setCartItems] = useState<any[]>([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        setCartItems(getCart());
        const handleCartUpdate = () => {
            setCartItems(getCart());
        };
        window.addEventListener('cart-updated', handleCartUpdate);
        return () => window.removeEventListener('cart-updated', handleCartUpdate);
    }, []);

    const updateQuantity = (id: number, change: number) => {
        setCartItems(prev => {
            const updated = prev.map(item =>
                item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
            );
            saveCart(updated);
            return updated;
        });
    };

    const removeItem = (id: number) => {
        setCartItems(prev => {
            const updated = prev.filter(item => item.id !== id);
            saveCart(updated);
            return updated;
        });
    };

    return (
        <>
            <Head title="Cart & Checkout - Toddy & Co" />
            <div className="bg-surface text-on-surface font-body min-h-screen">
                {/* TopNavBar */}
                <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-8">
                        <Link href={route('menu.index', (typeof window !== 'undefined' ? localStorage.getItem('table_number') : null) || 'T01')} className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5] font-['Plus_Jakarta_Sans'] tracking-tight">Toddy & Co</Link>
                    </div>
                    <Link href={route('menu.index', (typeof window !== 'undefined' ? localStorage.getItem('table_number') : null) || 'T01')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold">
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
                            <Link href={route('menu.index', (typeof window !== 'undefined' ? localStorage.getItem('table_number') : null) || 'T01')} className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-headline font-extrabold text-sm active:scale-95 transition-transform flex items-center gap-2">
                                Browse Menu
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </Link>
                        </div>
                    ) : (
                        <CheckoutForm cartItems={cartItems} updateQuantity={updateQuantity} removeItem={removeItem} auth={auth} global_settings={global_settings} />
                    )}
                </main>
            </div>
        </>
    );
}
