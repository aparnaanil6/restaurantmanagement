import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminDashboard({ metrics }: any) {
    return (
        <>
            <Head title="Toddy & Co Admin - Dashboard" />

            {/* Welcome Header */}
            <div className="mb-10">
                <h2 className="text-3xl font-extrabold text-on-surface tracking-tighter mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Morning, Chef!</h2>
                <p className="text-on-surface-variant font-medium">Here's what's happening in your kitchen today.</p>
            </div>

            {/* Analytics Grid (Bento Style) */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {/* Key Stat: Total Revenue */}
                <div className="md:col-span-2 lg:col-span-1 bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-primary shadow-yellow-900/5">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Total Orders Today</span>
                        <span className="material-symbols-outlined text-primary">payments</span>
                    </div>
                    <h3 className="text-3xl font-extrabold text-on-surface mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{metrics.total_orders || 0}</h3>
                    <div className="flex items-center gap-1 text-tertiary text-xs font-bold">
                        <span className="material-symbols-outlined text-xs">trending_up</span>
                        <span>$ {(metrics.revenue || 0).toFixed(2)} Revenue</span>
                    </div>
                </div>

                {/* Key Stat: Active Orders */}
                <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm shadow-yellow-900/5 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Active Orders</span>
                        <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                    </div>
                    <h3 className="text-4xl font-extrabold text-on-surface mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{metrics.active_orders || 0}</h3>
                    <p className="text-xs text-on-surface-variant font-medium">Currently in kitchen</p>
                    
                    {/* Subtle graphic element */}
                    <div className="absolute -right-4 -bottom-4 opacity-5">
                        <span className="material-symbols-outlined text-9xl">shopping_bag</span>
                    </div>
                </div>

                {/* Summary Chart Card */}
                <div className="md:col-span-3 lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm shadow-yellow-900/5">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h4 className="text-sm font-bold text-on-surface">Hourly Performance</h4>
                            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">Last 24 Hours</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="h-2 w-2 rounded-full bg-primary"></span>
                            <span className="h-2 w-2 rounded-full bg-stone-200"></span>
                        </div>
                    </div>
                    
                    {/* Simulated Chart Visualization */}
                    <div className="flex items-end justify-between h-32 gap-2 mt-4">
                        <div className="w-full bg-stone-100 rounded-t-lg h-1/2 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-3/4 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-2/3 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-primary rounded-t-lg h-full group relative hover:bg-primary-dim transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-4/5 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-1/2 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-3/5 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-2/5 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-3/4 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-5/6 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-2/3 group relative hover:bg-primary transition-colors"></div>
                        <div className="w-full bg-stone-100 rounded-t-lg h-1/2 group relative hover:bg-primary transition-colors"></div>
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">
                        <span>08:00</span>
                        <span>12:00</span>
                        <span>16:00</span>
                        <span>20:00</span>
                        <span>00:00</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Popular Items Section */}
                <section className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Trending Dishes</h3>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center py-16 text-center bg-surface-container-lowest rounded-2xl">
                        <span className="material-symbols-outlined text-5xl text-on-surface-variant/20 mb-4">trending_up</span>
                        <p className="font-headline font-bold text-lg text-on-surface-variant mb-1">No orders yet</p>
                        <p className="text-sm text-on-surface-variant/60">Trending dishes will appear here once orders start coming in.</p>
                    </div>
                </section>

                {/* Active Orders Quick View */}
                <section className="lg:col-span-1">
                    <div className="bg-surface-container p-6 rounded-3xl h-full flex flex-col">
                        <h3 className="text-xl font-bold tracking-tight text-on-surface mb-6 border-b border-outline-variant/10 pb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Kitchen</h3>
                        <div className="space-y-6 flex-1 flex flex-col items-center justify-center text-center py-8">
                            <span className="material-symbols-outlined text-4xl text-on-surface-variant/20">skillet</span>
                            <p className="text-sm text-on-surface-variant">No active orders right now.</p>
                        </div>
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
