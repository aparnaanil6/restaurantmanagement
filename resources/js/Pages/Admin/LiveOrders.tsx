```javascript
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function LiveOrders({ orders }) {
    const { patch } = useForm();

    const updateStatus = (orderId, newStatus) => {
        // Implementation for updating status, e.g. patch(route('orders.update', orderId), { status: newStatus })
        console.log(`Update ${orderId} to ${newStatus}`);
    };

    return (
        <AdminLayout>
            <Head title="Live Orders - Culinary Concierge Admin" />

            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Orders</h1>
                    <p className="text-on-surface-variant font-medium">Monitoring active tables in real-time.</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm font-semibold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                        Kitchen Active
                    </span>
                </div>
            </div>

            {/* Bento-style Order Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Dynamically Map Actual Orders if they exist, otherwise show placeholders for design */}
                {orders && orders.length > 0 ? (
                    orders.map(order => (
                        <div key={order.id} className={`bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group ${order.status === 'received' ? 'border-l-4 border-secondary-container' : ''}`}>
                            <div className="absolute top-0 right-0 p-4">
                                <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                                    order.status === 'received' ? 'text-on-secondary-container bg-secondary-container' :
                                    order.status === 'preparing' ? 'text-primary bg-primary-container/20' :
                                    'text-tertiary bg-tertiary-container/30'
                                }`}>
                                    {order.status === 'received' ? 'New Order' : order.status === 'preparing' ? 'In Preparation' : 'Ready to Serve'}
                                </span>
                            </div>
                            <div className="mb-6">
                                <span className="text-xs font-semibold text-on-surface-variant tracking-wider">#CC-8{order.id.toString().padStart(3, '0')}</span>
                                <h3 className="text-2xl font-bold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table {order.table?.table_number || 'N/A'}</h3>
                            </div>
                            <div className="space-y-4 mb-8 flex-1">
                                {order.order_items?.map(item => (
                                    <div key={item.id} className="flex justify-between items-start">
                                        <div className="flex gap-4">
                                            <span className="font-bold text-primary">{item.quantity}x</span>
                                            <div>
                                                <p className="font-bold text-on-surface">{item.menu_item?.name}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                                {order.status === 'received' && (
                                    <>
                                        <button onClick={() => updateStatus(order.id, 'preparing')} className="bg-primary-container text-on-primary-container py-3 px-4 rounded-full text-xs font-bold active:scale-95 transition-all">Start Preparing</button>
                                        <button disabled className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold opacity-50 cursor-not-allowed">Ready</button>
                                    </>
                                )}
                                {order.status === 'preparing' && (
                                    <>
                                        <button disabled className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold">Preparing</button>
                                        <button onClick={() => updateStatus(order.id, 'ready')} className="bg-primary text-on-primary py-3 px-4 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">Mark Ready</button>
                                    </>
                                )}
                                {order.status === 'ready' && (
                                    <button onClick={() => updateStatus(order.id, 'served')} className="col-span-2 w-full bg-tertiary text-on-tertiary py-4 rounded-full text-sm font-extrabold shadow-lg shadow-tertiary/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined">delivery_dining</span>
                                        Mark as Served
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <>
                        {/* Fallback to Exact Mockup UI if DB is empty to maintain exact HTML design representation */}
                        {/* Order Card 1: Preparing */}
                        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary-container/20 px-3 py-1 rounded-full">In Preparation</span>
                            </div>
                            <div className="mb-6">
                                <span className="text-xs font-semibold text-on-surface-variant tracking-wider">#CC-8294</span>
                                <h3 className="text-2xl font-bold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table 14</h3>
                            </div>
                            <div className="space-y-4 mb-8 flex-1">
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <span className="font-bold text-primary">1x</span>
                                        <div>
                                            <p className="font-bold text-on-surface">Truffle Risotto</p>
                                            <p className="text-xs text-on-surface-variant">No parsley, extra parmesan</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <span className="font-bold text-primary">1x</span>
                                        <div>
                                            <p className="font-bold text-on-surface">Elderflower Fizz</p>
                                            <p className="text-xs text-on-surface-variant">Extra ice, lemon garnish</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                                <button className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold hover:bg-secondary-container transition-colors">Preparing</button>
                                <button className="bg-primary text-on-primary py-3 px-4 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">Mark Ready</button>
                            </div>
                        </div>

                        {/* Order Card 2: Received */}
                        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group border-l-4 border-secondary-container">
                            <div className="absolute top-0 right-0 p-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full">New Order</span>
                            </div>
                            <div className="mb-6">
                                <span className="text-xs font-semibold text-on-surface-variant tracking-wider">#CC-8298</span>
                                <h3 className="text-2xl font-bold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table 02</h3>
                            </div>
                            <div className="space-y-4 mb-8 flex-1">
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <span className="font-bold text-primary">2x</span>
                                        <div>
                                            <p className="font-bold text-on-surface">Wagyu Burger</p>
                                            <p className="text-xs text-on-surface-variant">Medium-rare, sweet potato fries</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                                <button className="bg-primary-container text-on-primary-container py-3 px-4 rounded-full text-xs font-bold active:scale-95 transition-all">Start Preparing</button>
                                <button className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold opacity-50 cursor-not-allowed">Ready</button>
                            </div>
                        </div>

                        {/* Order Card 3: Ready */}
                        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-tertiary bg-tertiary-container/30 px-3 py-1 rounded-full">Ready to Serve</span>
                            </div>
                            <div className="mb-6">
                                <span className="text-xs font-semibold text-on-surface-variant tracking-wider">#CC-8285</span>
                                <h3 className="text-2xl font-bold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table 07</h3>
                            </div>
                            <div className="space-y-4 mb-8 flex-1">
                                <div className="flex justify-between items-start bg-surface-container-low p-3 rounded-lg">
                                    <div className="flex gap-4">
                                        <span className="font-bold text-primary">1x</span>
                                        <p className="font-bold text-on-surface">Seared Scallops</p>
                                    </div>
                                    <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                                </div>
                            </div>
                            <div className="mt-auto">
                                <button className="w-full bg-tertiary text-on-tertiary py-4 rounded-full text-sm font-extrabold shadow-lg shadow-tertiary/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">delivery_dining</span>
                                    Mark as Served
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {/* Empty State Suggestion / Stats Card */}
                <div className="bg-gradient-to-br from-[#ffd709] to-[#f2e752] rounded-xl p-8 flex flex-col justify-center items-center text-center text-[#5b4b00]">
                    <span className="material-symbols-outlined text-5xl mb-4">restaurant</span>
                    <h4 className="text-xl font-extrabold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kitchen Performance</h4>
                    <p className="text-sm font-medium opacity-80 mb-6">Average preparation time: 14.2 mins. Keep up the great work!</p>
                    <div className="w-full bg-white/40 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#5b4b00] h-full w-[85%]"></div>
                    </div>
                </div>

            </div>
        </>
    );
}

LiveOrders.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
