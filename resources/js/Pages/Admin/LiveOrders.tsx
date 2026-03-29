import React from 'react';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function LiveOrders({ orders }) {
    const { errors } = usePage().props as any;

    React.useEffect(() => {
        if (errors?.conflict) {
            alert(errors.conflict);
            router.reload({ only: ['orders', 'errors'] });
        }
    }, [errors]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ only: ['orders'] });
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const updateStatus = (order, newStatus) => {
        router.patch(route('admin.orders.status', order.id), {
            status: newStatus,
            updated_at: order.updated_at
        });
    };

    return (
        <>
            <Head title="Live Orders - Toddy & Co Admin" />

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
                        <div key={order.id} className={"bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group " + (order.status === 'received' ? 'border-l-4 border-secondary-container' : '')}>
                            <div className="absolute top-0 right-0 p-4">
                                <span className={"text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full " + (
                                    order.status === 'received' ? 'text-on-secondary-container bg-secondary-container' :
                                    order.status === 'preparing' ? 'text-primary bg-primary-container/20' :
                                    'text-tertiary bg-tertiary-container/30'
                                )}>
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
                                        <button onClick={() => updateStatus(order, 'preparing')} className="bg-primary-container text-on-primary-container py-3 px-4 rounded-full text-xs font-bold active:scale-95 transition-all">Start Preparing</button>
                                        <button disabled className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold opacity-50 cursor-not-allowed">Ready</button>
                                    </>
                                )}
                                {order.status === 'preparing' && (
                                    <>
                                        <button disabled className="bg-surface-container-high text-on-surface py-3 px-4 rounded-full text-xs font-bold">Preparing</button>
                                        <button onClick={() => updateStatus(order, 'ready')} className="bg-primary text-on-primary py-3 px-4 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">Mark Ready</button>
                                    </>
                                )}
                                {order.status === 'ready' && (
                                    <button onClick={() => updateStatus(order, 'served')} className="col-span-2 w-full bg-tertiary text-on-tertiary py-4 rounded-full text-sm font-extrabold shadow-lg shadow-tertiary/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined">delivery_dining</span>
                                        Mark as Served
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-center bg-surface-container-lowest rounded-xl">
                        <span className="material-symbols-outlined text-6xl text-on-surface-variant/20 mb-4">receipt_long</span>
                        <p className="font-headline font-bold text-xl text-on-surface-variant mb-2">No active orders</p>
                        <p className="text-sm text-on-surface-variant/60">Orders will appear here in real-time when customers place them.</p>
                    </div>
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
