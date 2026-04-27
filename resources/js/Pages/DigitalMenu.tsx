import React, { useState, useEffect } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: string | number;
    image_path?: string;
    availability: boolean;
    popularity?: string;
}

interface Category {
    id: number;
    name: string;
    menu_items: MenuItem[];
}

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

export default function DigitalMenu({ categories, filters }: { categories: Category[], filters?: { search?: string } }) {
    const pageProps = usePage().props as any;
    const initialAssistanceStatus = pageProps.assistance_status || 'none';

    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id || null);
    const [quantities, setQuantities] = useState<Record<number, number>>({});
    const [cartCount, setCartCount] = useState(0);
    const [tableNumber, setTableNumber] = useState('T01');
    const [addedItemId, setAddedItemId] = useState<number | null>(null);
    const [assistanceStatus, setAssistanceStatus] = useState(initialAssistanceStatus);
    const [isRequestingAssistance, setIsRequestingAssistance] = useState(false);
    const [showAssistanceModal, setShowAssistanceModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState(filters?.search || '');

    useEffect(() => {
        setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
        const onCartUpdate = () => setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
        window.addEventListener('cart-updated', onCartUpdate);

        // Track table from query or localStorage so orders are bound to a table from scan
        const params = new URLSearchParams(window.location.search);
        const paramTable = params.get('table');
        const storedTable = localStorage.getItem('table_number');

        if (paramTable) {
            const normalized = paramTable.toUpperCase();
            setTableNumber(normalized);
            localStorage.setItem('table_number', normalized);
        } else if (storedTable) {
            setTableNumber(storedTable);
        } else {
            setTableNumber('T01');
            localStorage.setItem('table_number', 'T01');
        }

        return () => window.removeEventListener('cart-updated', onCartUpdate);
    }, []);

    // Dedicated polling for assistance confirmation
    useEffect(() => {
        if (assistanceStatus === 'none') return;

        const pollAssistance = async () => {
            try {
                const response = await fetch(`/table/${tableNumber}/assistance/status`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.assistance_status === 'none' && assistanceStatus !== 'none') {
                        setAssistanceStatus('none');
                    }
                }
            } catch {
                // ignore
            }
        };

        const interval = setInterval(pollAssistance, 4000); // Poll every 4 seconds
        return () => clearInterval(interval);
    }, [assistanceStatus, tableNumber]);

    const requestAssistance = async () => {
        if (assistanceStatus !== 'none') {
            return;
        }

        setIsRequestingAssistance(true);

        try {
            const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
            const response = await fetch(`/table/${tableNumber}/assistance`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify({}),
            });

            if (response.ok) {
                const data = await response.json();
                setAssistanceStatus(data.assistance_status || 'requested');
                setShowAssistanceModal(true);
            }
        } catch {
            // ignore request errors
        } finally {
            setIsRequestingAssistance(false);
        }
    };

    const handleCloseAssistanceModal = async () => {
        setShowAssistanceModal(false);
        // Don't reset status - keep it as 'requested' until admin confirms
    };

    const getQuantity = (itemId: number) => quantities[itemId] || 1;

    const setQuantity = (itemId: number, value: number) => {
        setQuantities(prev => ({ ...prev, [itemId]: Math.max(1, value) }));
    };

    const handleAddToCart = (item: MenuItem) => {
        const cart = getCart();
        const qty = getQuantity(item.id);
        const existingIndex = cart.findIndex(c => c.id === item.id);

        if (existingIndex >= 0) {
            cart[existingIndex].quantity += qty;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: Number(item.price),
                description: item.description || '',
                image_path: item.image_path || '',
                quantity: qty
            });
        }

        saveCart(cart);
        setQuantities(prev => ({ ...prev, [item.id]: 1 }));

        // Show feedback
        setAddedItemId(item.id);
        setTimeout(() => setAddedItemId(null), 1500);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(window.location.pathname, { search: searchQuery }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Toddy & Co - Main Menu" />
            <div className="bg-surface min-h-screen text-on-surface">
                <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-8">
                        <span className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Toddy & Co</span>
                        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-surface-container-low pl-4 pr-1 py-1 rounded-full w-80 group">
                            <input
                                className="bg-transparent border-none focus:ring-0 text-sm w-full font-body pr-2"
                                placeholder="Search menu..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <div className="flex items-center gap-1">
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery('');
                                            router.get(window.location.pathname, {}, { preserveState: true, replace: true });
                                        }}
                                        className="p-1 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors rounded-full text-outline"
                                    >
                                        <span className="material-symbols-outlined text-xs">close</span>
                                    </button>
                                )}
                                <button type="submit" className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-full transition-all active:scale-90 shadow-sm hover:opacity-90">
                                    <span className="material-symbols-outlined text-sm">search</span>
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2 text-sm text-on-surface-variant bg-surface-container-low rounded-full px-3 py-1">
                            <span className="material-symbols-outlined text-base">table_restaurant</span>
                            Table: {tableNumber}
                        </div>
                        <Link href={(window as any).route('cart.index', { table: tableNumber })} as="a" className="relative p-2 hover:opacity-80 transition-opacity active:scale-95 duration-200">
                            <span className="material-symbols-outlined text-[#6c5a00] dark:text-[#ffd709]">shopping_cart</span>
                            {cartCount > 0 && (
                                <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-on-primary text-[10px] flex items-center justify-center rounded-full font-bold">{cartCount}</span>
                            )}
                        </Link>
                    </div>
                </nav>

                {/* Content Wrapper */}
                <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
                    {/* Welcome Hero */}
                    <header className="mb-10">
                        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Seasonal Collection</h1>
                        <p className="text-on-surface-variant max-w-xl font-body leading-relaxed text-sm">Experience a curated selection of flavors, crafted with locally sourced ingredients.</p>
                        
                        {/* Allergy Warning */}
                        <div className="mt-4 flex items-center gap-2 text-[#854d0e] dark:text-[#fde047] bg-amber-50 dark:bg-amber-900/20 px-4 py-2 rounded-xl border border-amber-100 dark:border-amber-900/30 w-fit animate-fade-in text-xs font-bold">
                            <span className="material-symbols-outlined text-lg">warning</span>
                            <span>If you have any food allergy, please request assistance before ordering.</span>
                        </div>
                    </header>

                    <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] items-center">
                        <div className="rounded-3xl bg-surface-container p-6 border border-stone-200 dark:border-stone-800 shadow-sm max-w-xl">
                            <p className="font-bold text-on-surface">Need help at your table?</p>
                            <p className="text-sm text-on-surface-variant mt-1 max-w-md">Request staff assistance and we will respond as soon as possible.</p>
                        </div>
                        <div className="flex flex-col gap-3 items-center justify-center">
                            <button
                                onClick={requestAssistance}
                                disabled={assistanceStatus !== 'none' || isRequestingAssistance}
                                className={`rounded-full px-8 py-3 font-headline font-bold text-sm transition-all duration-200 ${assistanceStatus === 'none'
                                    ? 'bg-primary-fixed text-on-primary-fixed hover:bg-primary'
                                    : assistanceStatus === 'requested'
                                        ? 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
                                        : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
                                    }`}
                            >
                                {assistanceStatus === 'none'
                                    ? 'Request Staff Assistance'
                                    : assistanceStatus === 'requested'
                                        ? 'Pending approval...'
                                        : 'Staff will address you soon'}
                            </button>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    {categories.length > 0 ? (
                        <>
                            <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-10 pb-2 sticky top-20 z-40 bg-[#f9f6f5]/80 backdrop-blur-md -mx-6 px-6 py-3" style={{ scrollbarWidth: 'none' }}>
                                {categories.map(category => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`flex-shrink-0 px-6 py-2 rounded-full font-headline font-bold text-[13px] transition-colors ${selectedCategory === category.id
                                            ? 'bg-primary-container text-on-primary-fixed shadow-sm'
                                            : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant'
                                            }`}
                                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>

                            {/* Menu Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {categories
                                    .find(c => c.id === selectedCategory)
                                    ?.menu_items?.map(item => (
                                        <div key={item.id} className="bg-surface-container-lowest rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-300">
                                            <div className="relative h-48 overflow-hidden bg-surface-container">
                                                {item.image_path ? (
                                                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.image_path} alt={item.name} />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 font-bold">No Image</div>
                                                )}
                                                {item.popularity === 'bestseller' && (
                                                    <div className="absolute top-3 right-3 bg-primary-container px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest text-on-primary-fixed">Bestseller</div>
                                                )}
                                                {/* Added to cart feedback */}
                                                {addedItemId === item.id && (
                                                    <div className="absolute inset-0 bg-primary/80 flex items-center justify-center animate-pulse">
                                                        <div className="flex items-center gap-2 text-white font-headline font-bold text-base">
                                                            <span className="material-symbols-outlined text-lg">check_circle</span>
                                                            Added!
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-5">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-lg font-extrabold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.name}</h3>
                                                    <span className="text-primary font-bold font-headline text-base">${Number(item.price).toFixed(2)}</span>
                                                </div>
                                                <p className="text-on-surface-variant text-xs font-body mb-6 leading-relaxed line-clamp-2">{item.description}</p>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1.5 space-x-3">
                                                        <button type="button" onClick={() => setQuantity(item.id, getQuantity(item.id) - 1)} className="text-on-surface-variant hover:text-primary transition-colors flex items-center"><span className="material-symbols-outlined text-base">remove</span></button>
                                                        <span className="font-bold font-headline w-4 text-center text-sm">{getQuantity(item.id)}</span>
                                                        <button type="button" onClick={() => setQuantity(item.id, getQuantity(item.id) + 1)} className="text-on-surface-variant hover:text-primary transition-colors flex items-center"><span className="material-symbols-outlined text-base">add</span></button>
                                                    </div>
                                                    <button onClick={() => handleAddToCart(item)} className="bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-white px-5 py-2 rounded-full font-headline font-bold text-[11px] transition-all duration-300 uppercase tracking-wider">
                                                        Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-24 text-center">
                            <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4">restaurant_menu</span>
                            <h3 className="font-headline text-2xl font-bold text-on-surface-variant mb-2">Menu Coming Soon</h3>
                            <p className="text-on-surface-variant/60">Our menu is being prepared. Check back shortly!</p>
                        </div>
                    )}
                </main>

                {showAssistanceModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
                        <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden border border-stone-200 dark:border-stone-800">
                            <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                                    <span className="material-symbols-outlined text-3xl">support_agent</span>
                                </div>
                                <h3 className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Staff will address you soon</h3>
                                <p className="text-stone-500 dark:text-stone-400 mb-8">Your assistance request has been sent for table {tableNumber}. A team member is on the way.</p>

                                <button
                                    onClick={handleCloseAssistanceModal}
                                    className="py-3 px-6 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                                >
                                    OK
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                {/* Floating View Cart Summary */}
                {cartCount > 0 && (
                    <div className="fixed bottom-0 md:bottom-6 left-0 w-full z-50 px-6 pb-24 md:pb-8 pointer-events-none">
                        <div className="max-w-xl mx-auto bg-[#ffffff]/90 backdrop-blur-2xl rounded-3xl p-4 flex items-center justify-between shadow-[0_-4px_32px_rgba(47,46,46,0.12)] pointer-events-auto border border-white/50">
                            <div className="flex items-center gap-4 pl-4">
                                <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center text-on-primary-fixed">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
                                </div>
                                <div>
                                    <p className="font-headline font-bold text-sm leading-tight">{cartCount} item{cartCount !== 1 ? 's' : ''} selected</p>
                                    <p className="font-body text-primary font-bold text-xs uppercase tracking-wider">
                                        ${getCart().reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)} total
                                    </p>
                                </div>
                            </div>
                            <Link href={(window as any).route('cart.index')} className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-2xl font-headline font-black text-sm active:scale-95 transition-transform flex items-center gap-2">
                                View Cart
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                )}

                {/* Bottom Navigation Shell (Mobile Only) */}
                <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#ffffff]/85 dark:bg-[#1e1e1e]/85 backdrop-blur-xl shadow-[0_-4px_32px_rgba(47,46,46,0.06)] rounded-t-3xl">
                    <Link href={(window as any).route('menu.index', tableNumber)} className="flex flex-col items-center justify-center bg-[#ffd709]/20 text-[#6c5a00] dark:text-[#ffd709] rounded-2xl px-5 py-2">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant_menu</span>
                        <span className="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider mt-1">Menu</span>
                    </Link>
                    <div className="flex flex-col items-center justify-center text-[#afacac] dark:text-[#8e8e8e] px-5 py-2">
                        <span className="material-symbols-outlined">receipt_long</span>
                        <span className="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider mt-1">Orders</span>
                    </div>
                </nav>
            </div>
        </>
    );
}

