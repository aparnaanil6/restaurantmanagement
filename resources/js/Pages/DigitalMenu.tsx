import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';

export default function DigitalMenu({ categories }) {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id || null);

    const handleAddToCart = (item) => {
        // We will implement Cart Context later
        console.log("Added to cart", item.name);
    };

    return (
        <>
            <Head title="Culinary Concierge - Main Menu" />
            <div className="bg-surface min-h-screen text-on-surface">
                {/* Top Navigation */}
                <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-8">
                        <span className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Culinary Concierge</span>
                        <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-full w-80">
                            <span className="material-symbols-outlined text-outline text-sm">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-sm w-full font-body" placeholder="Search menu..." type="text" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href={route('cart.index')} className="relative p-2 hover:opacity-80 transition-opacity active:scale-95 duration-200">
                            <span className="material-symbols-outlined text-[#6c5a00] dark:text-[#ffd709]">shopping_cart</span>
                            <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-on-primary text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
                        </Link>
                    </div>
                </nav>

                {/* Content Wrapper */}
                <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
                    {/* Welcome Hero */}
                    <header className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Seasonal Collection</h1>
                        <p className="text-on-surface-variant max-w-xl font-body leading-relaxed">Experience a curated selection of flavors, crafted with locally sourced ingredients.</p>
                    </header>

                    {/* Category Tabs */}
                    <div className="flex gap-4 overflow-x-auto hide-scrollbar mb-16 pb-2 sticky top-20 z-40 bg-[#f9f6f5]/80 backdrop-blur-md -mx-6 px-6 py-4" style={{ scrollbarWidth: 'none' }}>
                        {categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`flex-shrink-0 px-8 py-3 rounded-full font-headline font-bold text-sm transition-colors ${
                                    selectedCategory === category.id 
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
                                <div key={item.id} className="bg-surface-container-lowest rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-300">
                                    <div className="relative h-64 overflow-hidden bg-surface-container">
                                        {item.image_path ? (
                                            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.image_path} alt={item.name} />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 font-bold">No Image</div>
                                        )}
                                        {item.popularity === 'bestseller' && (
                                            <div className="absolute top-4 right-4 bg-primary-container px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-on-primary-fixed">Bestseller</div>
                                        )}
                                    </div>
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-2xl font-bold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.name}</h3>
                                            <span className="text-primary font-bold font-headline text-lg">${item.price}</span>
                                        </div>
                                        <p className="text-on-surface-variant text-sm font-body mb-8 leading-relaxed">{item.description}</p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center bg-surface-container-low rounded-full px-4 py-2 space-x-4">
                                                <button className="text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined text-lg">remove</span></button>
                                                <span className="font-bold font-headline w-4 text-center">1</span>
                                                <button className="text-on-surface-variant hover:text-primary transition-colors"><span className="material-symbols-outlined text-lg">add</span></button>
                                            </div>
                                            <button onClick={() => handleAddToCart(item)} className="bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-white px-8 py-3 rounded-full font-headline font-extrabold text-sm transition-all duration-300">
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </main>

                {/* Floating View Cart Summary */}
                <div className="fixed bottom-0 md:bottom-6 left-0 w-full z-50 px-6 pb-24 md:pb-8 pointer-events-none">
                    <div className="max-w-xl mx-auto bg-[#ffffff]/90 backdrop-blur-2xl rounded-3xl p-4 flex items-center justify-between shadow-[0_-4px_32px_rgba(47,46,46,0.12)] pointer-events-auto border border-white/50">
                        <div className="flex items-center gap-4 pl-4">
                            <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center text-on-primary-fixed">
                                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>shopping_bag</span>
                            </div>
                            <div>
                                <p className="font-headline font-bold text-sm leading-tight">Items selected</p>
                                <p className="font-body text-primary font-bold text-xs uppercase tracking-wider">$... total</p>
                            </div>
                        </div>
                        <Link href={route('cart.index')} className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-2xl font-headline font-black text-sm active:scale-95 transition-transform flex items-center gap-2">
                            View Cart
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </Link>
                    </div>
                </div>

                {/* Bottom Navigation Shell (Mobile Only) */}
                <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#ffffff]/85 dark:bg-[#1e1e1e]/85 backdrop-blur-xl shadow-[0_-4px_32px_rgba(47,46,46,0.06)] rounded-t-3xl">
                    <Link href={route('menu.index')} className="flex flex-col items-center justify-center bg-[#ffd709]/20 text-[#6c5a00] dark:text-[#ffd709] rounded-2xl px-5 py-2">
                        <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>restaurant_menu</span>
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
