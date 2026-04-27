import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminDashboard({ metrics, chart_data, chart_labels, chart_counts, trending_dishes, live_orders }: any) {
    return (
        <>
            <Head title="Toddy & Co Admin - Dashboard" />

            {/* Welcome Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-extrabold text-on-surface tracking-tighter mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Morning, Chef!</h2>
                <p className="text-on-surface-variant font-medium text-sm">Here's what's happening in your kitchen today.</p>
            </div>

            {/* Analytics Grid (Bento Style) */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {/* Key Stat: Total Revenue */}
                <div className="md:col-span-2 lg:col-span-1 bg-surface-container-lowest p-5 rounded-xl shadow-sm border-l-4 border-primary shadow-yellow-900/5">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Total Orders Today</span>
                        <span className="material-symbols-outlined text-primary text-lg">payments</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-on-surface mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{metrics.total_orders || 0}</h3>
                    <div className="flex items-center gap-1 text-tertiary text-[11px] font-bold">
                        <span className="material-symbols-outlined text-[11px]">trending_up</span>
                        <span>$ {(metrics.revenue || 0).toFixed(2)} Revenue</span>
                    </div>
                </div>

                {/* Key Stat: Active Orders */}
                <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm shadow-yellow-900/5 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active Orders</span>
                        <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                    </div>
                    <h3 className="text-3xl font-extrabold text-on-surface mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{metrics.active_orders || 0}</h3>
                    <p className="text-[10px] text-on-surface-variant font-medium">Currently in kitchen</p>

                    {/* Subtle graphic element */}
                    <div className="absolute -right-4 -bottom-4 opacity-5">
                        <span className="material-symbols-outlined text-9xl">shopping_bag</span>
                    </div>
                </div>

                {/* Summary Chart Card */}
                <div className="md:col-span-3 lg:col-span-2 bg-surface-container-lowest p-5 rounded-xl shadow-sm shadow-yellow-900/5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h4 className="text-xs font-bold text-on-surface">Hourly Performance</h4>
                            <p className="text-[9px] text-on-surface-variant uppercase tracking-widest font-semibold">Last 24 Hours</p>
                        </div>
                        <div className="flex gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                            <span className="h-1.5 w-1.5 rounded-full bg-stone-200"></span>
                        </div>
                    </div>

                    {/* Dynamic Chart Visualization */}
                    <div className="flex items-end justify-between h-24 gap-1.5 mt-2 relative">
                        {(chart_data && chart_data.length > 0) ? chart_data.map((pct: number, i: number) => (
                            <div
                                key={i}
                                className={`w-full rounded-t-sm group relative transition-all duration-300 ${pct > 0 ? 'bg-primary hover:bg-primary-dim' : 'bg-stone-100 hover:bg-stone-200'}`}
                                style={{ height: `${Math.max(pct, 8)}%` }}
                            >
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                                    <div className="bg-stone-900 text-white text-[10px] px-2 py-1 rounded shadow-xl whitespace-nowrap">
                                        <p className="font-bold">{chart_counts?.[i] || 0} orders</p>
                                        <p className="opacity-70">{chart_labels?.[i]}</p>
                                    </div>
                                    <div className="w-2 h-2 bg-stone-900 rotate-45 mx-auto -mt-1"></div>
                                </div>
                            </div>
                        )) : (
                            Array.from({ length: 12 }).map((_, i) => (
                                <div key={i} className="w-full rounded-t-sm bg-stone-100" style={{ height: '8%' }} />
                            ))
                        )}
                        {(chart_data && chart_data.every((v: number) => v === 0)) && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">No orders recorded</p>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">
                        {(chart_labels || []).filter((_: string, i: number) => i % 3 === 0).map((l: string) => (
                            <span key={l}>{l}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Popular Items Section */}
                <section className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Trending Dishes</h3>
                    </div>

                    {(!trending_dishes || trending_dishes.length === 0) ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center bg-surface-container-lowest rounded-2xl">
                            <span className="material-symbols-outlined text-5xl text-on-surface-variant/20 mb-4">trending_up</span>
                            <p className="font-headline font-bold text-lg text-on-surface-variant mb-1">No orders yet</p>
                            <p className="text-sm text-on-surface-variant/60">Trending dishes will appear here once orders start coming in.</p>
                        </div>
                    ) : (
                        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm divide-y divide-outline-variant/10">
                            {trending_dishes.map((dish: any, i: number) => (
                                <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-surface-container transition-colors">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                                        i === 0 ? 'bg-primary text-on-primary' :
                                        i === 1 ? 'bg-secondary text-on-secondary' :
                                        'bg-surface-container text-on-surface-variant'
                                    }`}>#{i + 1}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-on-surface text-sm truncate">{dish.name}</p>
                                        <p className="text-xs text-on-surface-variant">{dish.category || '—'}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-sm font-extrabold text-on-surface">{dish.total_sold}<span className="text-xs font-normal text-on-surface-variant ml-1">sold</span></p>
                                        <p className="text-xs text-on-surface-variant">${Number(dish.price).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Active Orders Quick View */}
                <section className="lg:col-span-1">
                    <div className="bg-surface-container p-5 rounded-2xl h-full flex flex-col">
                        <h3 className="text-lg font-bold tracking-tight text-on-surface mb-4 border-b border-outline-variant/10 pb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Kitchen</h3>
                        {(!live_orders || live_orders.length === 0) ? (
                            <div className="space-y-6 flex-1 flex flex-col items-center justify-center text-center py-8">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant/20">skillet</span>
                                <p className="text-sm text-on-surface-variant">No active orders right now.</p>
                            </div>
                        ) : (
                            <div className="flex-1 space-y-3 overflow-y-auto">
                                {live_orders.map((order: any) => (
                                    <div key={order.id} className="bg-surface-container-lowest rounded-xl p-4 space-y-1.5">
                                        <div className="flex items-center justify-between">
                                            <span className="font-extrabold text-on-surface text-sm">{order.ref}</span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                                order.status === 'received'  ? 'text-primary bg-primary/10' :
                                                order.status === 'preparing' ? 'text-amber-500 bg-amber-500/10' :
                                                'text-tertiary bg-tertiary/10'
                                            }`}>{order.status}</span>
                                        </div>
                                        <p className="text-xs text-on-surface-variant font-medium">{order.table}</p>
                                        <p className="text-xs text-on-surface truncate">{order.items.join(', ')}{order.items_count > 3 ? ` +${order.items_count - 3} more` : ''}</p>
                                        <p className="text-[10px] text-on-surface-variant/60">{order.elapsed}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="mt-8 pt-6 border-t border-outline-variant/10">
                            <Link href={route('admin.orders')} className="w-full flex items-center justify-between text-on-surface group">
                                <span className="font-bold text-sm">Open Kitchen Manager</span>
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

AdminDashboard.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
