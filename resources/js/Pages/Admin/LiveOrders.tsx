import React from 'react';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface OrderItem {
    id: number;
    quantity: number;
    menu_item?: { name: string; price: string | number };
}

interface Order {
    id: number;
    status: string;
    total: string | number;
    created_at: string;
    updated_at: string;
    email?: string;
    payment_method?: string;
    table?: { table_number: string };
    order_items?: OrderItem[];
    special_notes?: string;
}

interface PaginatedOrders {
    data: Order[];
    from?: number;
    to?: number;
    total: number;
    links: any[];
}

export default function LiveOrders({ orders, pastOrders, filters }: {
    orders: Order[],
    pastOrders: PaginatedOrders,
    filters?: { search?: string }
}) {
    const { errors } = usePage().props as any;
    const [processingId, setProcessingId] = React.useState<number | null>(null);
    const [searchQuery, setSearchQuery] = React.useState(filters?.search || '');
    const [selectedOrder, setSelectedOrder] = React.useState<any>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = React.useState(false);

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

    const updateStatus = (order: Order, newStatus: string) => {
        setProcessingId(order.id);
        router.patch((window as any).route('admin.orders.status', order.id), {
            status: newStatus,
            updated_at: order.updated_at
        }, {
            onFinish: () => setProcessingId(null)
        });
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get((window as any).route('admin.orders'), { search: searchQuery }, { preserveState: true, replace: true });
    };

    const openDetails = (order: any) => {
        setSelectedOrder(order);
        setIsDetailsModalOpen(true);
    };

    return (
        <>
            <Head title="Orders - Toddy & Co Admin" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-on-surface mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Orders</h1>
                    <p className="text-on-surface-variant font-medium text-sm">Manage live kitchen activity and browse order history.</p>
                </div>
                <div className="flex flex-col md:flex-row gap-4 items-center w-full md:w-auto">
                    <form onSubmit={handleSearch} className="relative w-full md:w-80 flex items-center bg-surface-container-lowest pl-4 pr-1 py-1 rounded-xl shadow-sm group">
                        <input
                            type="text"
                            placeholder="Search Order ID (e.g. #CC-8001)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent border-none focus:ring-0 text-sm py-2 pr-2"
                        />
                        <div className="flex items-center gap-1">
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        router.get((window as any).route('admin.orders'), {}, { preserveState: true, replace: true });
                                    }}
                                    className="p-1 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                                >
                                    <span className="material-symbols-outlined text-xs">close</span>
                                </button>
                            )}
                            <button type="submit" className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-lg transition-all active:scale-95">
                                <span className="material-symbols-outlined text-sm">search</span>
                            </button>
                        </div>
                    </form>
                    <div className="flex gap-2 whitespace-nowrap">
                        <span className="px-4 py-2 bg-surface-container-high rounded-full text-sm font-semibold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                            Kitchen Active
                        </span>
                    </div>
                </div>
            </div>

            {/* Section 1: Live Orders */}
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-primary">dining</span>
                    <h2 className="text-xl font-extrabold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Kitchen</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {orders && orders.length > 0 ? (
                        orders.map((order: Order) => (
                            <div key={order.id} className={"bg-surface-container-lowest rounded-xl p-6 shadow-[0_32px_64px_-15px_rgba(47,46,46,0.06)] flex flex-col relative overflow-hidden group " + (order.status === 'received' ? 'border-l-4 border-secondary-container' : '')}>
                                <div className="absolute top-0 right-0 p-4 flex gap-2">
                                    <button onClick={() => openDetails(order)} className="p-1.5 bg-surface-container hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-colors group/eye">
                                        <span className="material-symbols-outlined text-lg">visibility</span>
                                    </button>
                                    <span className={"text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md " + (
                                        order.status === 'received' ? 'text-on-secondary-container bg-secondary-container' :
                                            order.status === 'preparing' ? 'text-primary bg-primary-container/20' :
                                                'text-tertiary bg-tertiary-container/30'
                                    )}>
                                        {order.status === 'received' ? 'New' : order.status === 'preparing' ? 'Prep' : 'Ready'}
                                    </span>
                                </div>
                                <div className="mb-4">
                                    <span className="text-[10px] font-semibold text-on-surface-variant tracking-wider">#CC-8{order.id.toString().padStart(3, '0')}</span>
                                    <h3 className="text-lg font-extrabold mt-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table {order.table?.table_number || 'N/A'}</h3>
                                </div>
                                <div className="space-y-4 mb-8 flex-1">
                                    {order.order_items?.map(item => (
                                        <div key={item.id} className="flex justify-between items-start">
                                            <div className="flex gap-4">
                                                <span className="font-bold text-primary">{item.quantity}x</span>
                                                <div>
                                                    <p className="font-bold text-on-surface text-sm">{item.menu_item?.name}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-auto">
                                    {order.status === 'received' && (
                                        <>
                                            <button
                                                onClick={() => updateStatus(order, 'preparing')}
                                                disabled={processingId === order.id}
                                                className="bg-primary-container text-on-primary-container py-2 px-3 rounded-full text-[11px] font-bold active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                {processingId === order.id ? (
                                                    <span className="material-symbols-outlined animate-spin text-xs">hourglass_bottom</span>
                                                ) : null}
                                                Start Preparing
                                            </button>
                                            <button disabled className="bg-surface-container-high text-on-surface py-2 px-3 rounded-full text-[11px] font-bold opacity-50 cursor-not-allowed">Ready</button>
                                        </>
                                    )}
                                    {order.status === 'preparing' && (
                                        <>
                                            <button disabled className="bg-surface-container-high text-on-surface py-2 px-3 rounded-full text-[11px] font-bold">Preparing</button>
                                            <button
                                                onClick={() => updateStatus(order, 'ready')}
                                                disabled={processingId === order.id}
                                                className="bg-primary text-on-primary py-2 px-3 rounded-full text-[11px] font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                {processingId === order.id ? (
                                                    <span className="material-symbols-outlined animate-spin text-xs">hourglass_bottom</span>
                                                ) : null}
                                                Mark Ready
                                            </button>
                                        </>
                                    )}
                                    {order.status === 'ready' && (
                                        <button
                                            onClick={() => updateStatus(order, 'served')}
                                            disabled={processingId === order.id}
                                            className="col-span-2 w-full bg-tertiary text-on-tertiary py-3 rounded-full text-xs font-bold shadow-lg shadow-tertiary/20 active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            {processingId === order.id ? (
                                                <span className="material-symbols-outlined animate-spin text-sm">hourglass_bottom</span>
                                            ) : (
                                                <span className="material-symbols-outlined text-base">delivery_dining</span>
                                            )}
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
                            <p className="text-sm text-on-surface-variant/60">Active orders will appear here in real-time.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Section 2: Order History */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-stone-500">history</span>
                    <h2 className="text-xl font-extrabold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Order History</h2>
                </div>

                <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-surface-container/30">
                                    <th className="px-8 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Order ID</th>
                                    <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Table</th>
                                    <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Items</th>
                                    <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Total</th>
                                    <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Time</th>
                                    <th className="px-8 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {pastOrders?.data && pastOrders.data.length > 0 ? (
                                    pastOrders.data.map((order: any) => (
                                        <tr key={order.id} className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-3">
                                                <span className="text-xs font-bold text-on-surface font-mono">#CC-8{order.id.toString().padStart(3, '0')}</span>
                                            </td>
                                            <td className="px-6 py-3">
                                                <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-md text-[9px] font-bold uppercase tracking-tighter">Table {order.table?.table_number || 'N/A'}</span>
                                            </td>
                                            <td className="px-6 py-3">
                                                <div className="flex flex-col gap-0.5">
                                                    <p className="text-[11px] font-bold text-on-surface">{order.order_items?.[0]?.menu_item?.name || 'Item'} {order.order_items?.length > 1 ? `+ ${order.order_items.length - 1} more` : ''}</p>
                                                    <p className="text-[9px] text-on-surface-variant">{order.order_items?.length} items total</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3">
                                                <p className="text-xs font-bold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>${Number(order.total).toFixed(2)}</p>
                                            </td>
                                            <td className="px-6 py-3">
                                                <p className="text-[10px] text-on-surface-variant">{new Date(order.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</p>
                                            </td>
                                            <td className="px-8 py-3 text-right">
                                                <button onClick={() => openDetails(order)} className="p-1.5 text-on-surface-variant hover:bg-white hover:shadow-sm rounded-md transition-all group/eye">
                                                    <span className="material-symbols-outlined text-lg group-hover:text-primary">visibility</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center">
                                                <span className="material-symbols-outlined text-5xl text-on-surface-variant/20 mb-4">history</span>
                                                <p className="font-headline font-bold text-lg text-on-surface-variant mb-1">No orders found</p>
                                                <p className="text-sm text-on-surface-variant/60">Try searching with a different order ID.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="px-8 py-6 border-t border-surface-container flex items-center justify-between">
                        <p className="text-xs text-on-surface-variant font-medium">
                            Showing {pastOrders?.from || 0} to {pastOrders?.to || 0} of {pastOrders?.total || 0} orders
                        </p>
                        <div className="flex gap-8">
                            {pastOrders?.links && pastOrders.links.map((link: any, index: number) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    preserveScroll
                                    preserveState
                                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs transition-colors ${link.active ? 'bg-primary-container text-on-primary-container font-bold' : 'hover:bg-surface-container font-medium text-on-surface'} ${(link.url === null) ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label.replace('&laquo;', '<span class="material-symbols-outlined text-sm leading-none mt-[2px]">chevron_left</span>').replace('&raquo;', '<span class="material-symbols-outlined text-sm leading-none mt-[2px]">chevron_right</span>') }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Details Modal (Logout style design) */}
            {isDetailsModalOpen && selectedOrder && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-stone-900 rounded-3xl p-0 max-w-xl w-full shadow-2xl relative overflow-hidden flex flex-col md:flex-row">
                        <div className="md:w-1/3 bg-surface-container-high border-r border-surface-container p-8 flex flex-col items-center text-center justify-center relative">
                            <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-4xl">receipt_long</span>
                            </div>
                            <h3 className="text-xl font-extrabold text-on-surface mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Order Detail</h3>
                            <p className="text-on-surface-variant text-xs font-mono font-bold tracking-widest">#CC-8{selectedOrder.id.toString().padStart(3, '0')}</p>

                            <div className="mt-8 pt-8 border-t border-surface-container w-full">
                                <span className={"block px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest " + (
                                    selectedOrder.status === 'served' ? 'text-emerald-700 bg-emerald-100' :
                                        selectedOrder.status === 'ready' ? 'text-tertiary bg-tertiary-container' :
                                            'text-primary bg-primary-container'
                                )}>
                                    {selectedOrder.status}
                                </span>
                            </div>
                        </div>

                        <div className="md:w-2/3 p-8 flex flex-col">
                            <div className="mb-6 flex justify-between items-start">
                                <div>
                                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Customer / Table</p>
                                    <h4 className="text-xl font-extrabold text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table {selectedOrder.table?.table_number || 'Guest'}</h4>
                                    <p className="text-xs text-on-surface-variant mt-1">{selectedOrder.email}</p>
                                </div>
                                <button onClick={() => setIsDetailsModalOpen(false)} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>

                            <div className="flex-1 space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Order Items</p>
                                {selectedOrder.order_items?.map((item: any) => (
                                    <div key={item.id} className="flex justify-between items-center bg-surface-container-low p-3 rounded-xl">
                                        <div className="flex gap-4">
                                            <span className="text-primary font-bold">{item.quantity}x</span>
                                            <div>
                                                <p className="font-bold text-sm text-on-surface">{item.menu_item?.name}</p>
                                            </div>
                                        </div>
                                        <span className="font-bold text-sm text-on-surface-variant">${(Number(item.menu_item?.price) * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            {selectedOrder.special_notes && (
                                <div className="mt-6 pt-6 border-t border-surface-container">
                                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">Special Notes</p>
                                    <div className="bg-surface-container-low p-3 rounded-xl">
                                        <p className="text-sm text-on-surface leading-relaxed">{selectedOrder.special_notes}</p>
                                    </div>
                                </div>
                            )}

                            <div className="mt-8 pt-6 border-t border-surface-container">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold text-on-surface-variant">Payment Method</span>
                                    <div className="flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm text-on-surface-variant">{selectedOrder.payment_method === 'card' ? 'credit_card' : 'payments'}</span>
                                        <span className="text-xs font-bold text-on-surface capitalize">{selectedOrder.payment_method}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-on-surface">Total Amount</span>
                                    <span className="text-2xl font-black text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>${Number(selectedOrder.total).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

LiveOrders.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;