import React, { useEffect, useState } from 'react';
import { Head, Link, useForm, usePage, router } from '@inertiajs/react';

export default function OrderTracking({ order: initialOrder }: any) {
    const { auth } = usePage().props as any;
    const tableNumber = typeof window !== 'undefined' ? localStorage.getItem('table_number') || 'T01' : 'T01';
    const [order, setOrder] = useState(initialOrder);

    useEffect(() => {
        const pollStatus = async () => {
            try {
                const response = await fetch(`/order/${initialOrder.id}/status`);
                if (response.ok) {
                    const data = await response.json();
                    setOrder((prev: any) => ({
                        ...prev,
                        status: data.status,
                        estimated_time: data.estimated_time || prev.estimated_time,
                    }));
                }
            } catch (error) {
                console.error('Polling error:', error);
            }
        };

        const interval = setInterval(pollStatus, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, [initialOrder.id]);

    // Helper to determine status progress
    const statuses = ['received', 'preparing', 'ready', 'served'];
    const currentStatusIndex = statuses.indexOf(order.status);
    const progressWidth = `${(currentStatusIndex / (statuses.length - 1)) * 100}%`;

    useEffect(() => {
        if (order.status === 'served') {
            router.visit(route('home'));
            return;
        }
    }, [order.status]);

    return (
        <>
            <Head title={`Order #${order.id} | Toddy & Co`} />
            <div className="bg-background font-body text-on-surface antialiased min-h-screen">
                {/* Top Navigation Bar */}
                <header className="fixed top-0 left-0 w-full flex justify-between items-center px-6 py-4 bg-[#f9f6f5]/85 dark:bg-[#2f2e2e]/85 backdrop-blur-xl z-50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-4">
                        <span className="text-xl font-black text-[#2f2e2e] dark:text-[#f9f6f5]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Toddy & Co</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href={route('menu.index', tableNumber)} className="material-symbols-outlined text-[#6c5a00] dark:text-[#ffd709] hover:opacity-80 transition-opacity active:scale-95 duration-200">restaurant_menu</Link>
                    </div>
                </header>

                <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto">
                    {/* Success Hero */}
                    <section className="text-center mb-12">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-container mb-6">
                            <span className="material-symbols-outlined text-on-primary-container text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        </div>
                        <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            {order.status === 'received' ? 'Order Placed Successfully!' : 'Order is in progress'}
                        </h1>
                        <p className="text-on-surface-variant text-lg">Your gourmet experience is being prepared.</p>
                    </section>

                    {/* Order Info Bento */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
                            <p className="text-xs font-label uppercase tracking-widest text-outline mb-1">Order ID</p>
                            <p className="font-headline font-bold text-lg">#{order.id}</p>
                        </div>
                        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
                            <p className="text-xs font-label uppercase tracking-widest text-outline mb-1">Table No.</p>
                            <p className="font-headline font-bold text-lg">{order.table?.table_number}</p>
                        </div>
                    </div>

                    {/* Live Tracker Canvas */}
                    <section className="bg-surface-container-lowest rounded-3xl p-8 mb-8 relative overflow-hidden shadow-[0_-4px_32px_rgba(47,46,46,0.06)]">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h2 className="font-headline text-xl font-bold mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Tracking</h2>
                                <p className="text-sm text-tertiary font-medium flex items-center gap-2">
                                    {order.status !== 'served' && (
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                                        </span>
                                    )}
                                    Status: {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-label uppercase tracking-widest text-outline">Est. Time</p>
                                <p className="font-headline font-black text-2xl text-primary">{order.estimated_time || 15} min</p>
                            </div>
                        </div>

                        {/* Visual Status Tracker */}
                        <div className="relative px-2">
                            {/* Progress Line Background & Active Line (Aligned to centers) */}
                            <div className="absolute top-5 left-[28px] right-[28px] h-1 bg-surface-container rounded-full z-0 overflow-hidden">
                                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: progressWidth }}></div>
                            </div>
                            
                            <div className="relative flex justify-between z-10 w-full">
                                {/* Step 1: Received */}
                                <div className={`flex flex-col items-center gap-3 ${currentStatusIndex >= 0 ? '' : 'opacity-30'}`}>
                                    <div className={`w-10 h-10 rounded-full ${currentStatusIndex >= 0 ? 'bg-primary' : 'bg-surface-container'} flex items-center justify-center z-10 transition-colors`}>
                                        <span className={`material-symbols-outlined text-xl ${currentStatusIndex >= 0 ? 'text-primary-container' : 'text-outline'}`}>receipt_long</span>
                                    </div>
                                    <span className={`text-[10px] font-label font-bold uppercase tracking-wider ${currentStatusIndex >= 0 ? 'text-on-surface' : 'text-outline'}`}>Received</span>
                                </div>
                                {/* Step 2: Preparing */}
                                <div className={`flex flex-col items-center gap-3 ${currentStatusIndex >= 1 ? '' : 'opacity-30'}`}>
                                    <div className={`w-10 h-10 rounded-full ${currentStatusIndex >= 1 ? 'bg-primary' : 'bg-surface-container'} flex items-center justify-center z-10 transition-colors`}>
                                        <span className={`material-symbols-outlined text-xl ${currentStatusIndex >= 1 ? 'text-primary-container' : 'text-outline'}`} style={{ fontVariationSettings: "'FILL' 1" }}>skillet</span>
                                    </div>
                                    <span className={`text-[10px] font-label font-bold uppercase tracking-wider ${currentStatusIndex >= 1 ? 'text-on-surface' : 'text-outline'}`}>Preparing</span>
                                </div>
                                {/* Step 3: Ready */}
                                <div className={`flex flex-col items-center gap-3 ${currentStatusIndex >= 2 ? '' : 'opacity-30'}`}>
                                    <div className={`w-10 h-10 rounded-full ${currentStatusIndex >= 2 ? 'bg-primary' : 'bg-surface-container'} flex items-center justify-center z-10 transition-colors`}>
                                        <span className={`material-symbols-outlined text-xl ${currentStatusIndex >= 2 ? 'text-primary-container' : 'text-outline'}`}>restaurant</span>
                                    </div>
                                    <span className={`text-[10px] font-label font-bold uppercase tracking-wider ${currentStatusIndex >= 2 ? 'text-on-surface' : 'text-outline'}`}>Ready</span>
                                </div>
                                {/* Step 4: Served */}
                                <div className={`flex flex-col items-center gap-3 ${currentStatusIndex >= 3 ? '' : 'opacity-30'}`}>
                                    <div className={`w-10 h-10 rounded-full ${currentStatusIndex >= 3 ? 'bg-primary' : 'bg-surface-container'} flex items-center justify-center z-10 transition-colors`}>
                                        <span className={`material-symbols-outlined text-xl ${currentStatusIndex >= 3 ? 'text-primary-container' : 'text-outline'}`}>room_service</span>
                                    </div>
                                    <span className={`text-[10px] font-label font-bold uppercase tracking-wider ${currentStatusIndex >= 3 ? 'text-on-surface' : 'text-outline'}`}>Served</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Menu Details Breakdown */}
                    <section className="bg-surface-container-low rounded-3xl p-6 mb-8">
                        <h3 className="font-headline font-bold text-sm mb-4 text-on-surface-variant tracking-wide uppercase">Your Selection</h3>
                        <div className="space-y-6">
                            {order.order_items?.map(item => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 rounded-xl bg-surface-container-lowest overflow-hidden">
                                            {item.menu_item?.image_path ? (
                                                <img src={item.menu_item.image_path} alt={item.menu_item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gray-200"></div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-headline font-bold text-on-surface">{item.menu_item?.name} x{item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-headline font-bold text-primary">${Number(item.menu_item?.price || 0).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </section>



                    {/* Support Link */}
                    <div className="flex justify-center">
                        <a href="tel:5551234" className="inline-flex items-center gap-3 px-8 py-4 bg-surface-container-high text-on-surface font-headline font-bold rounded-full hover:opacity-80 transition-all active:scale-95">
                            <span className="material-symbols-outlined text-primary">call</span>
                            Call Staff
                        </a>
                    </div>
                </main>
            </div>
        </>
    );
}
