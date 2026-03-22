import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminDashboard({ metrics }: any) {
    return (
        <>
            <Head title="Culinary Concierge Admin - Dashboard" />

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
                        <button className="text-sm font-bold text-primary hover:underline">View All Report</button>
                    </div>
                    
                    <div className="space-y-4">
                        {/* Static Placeholder items based on design */}
                        {[
                            { name: 'Signature Miso Salmon Bowl', rev: '1,176.00', orders: 42, growth: '+18%', w: '85%', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZfDGUo2YK7GZv8aXde2wozJsd1GWpBoB9fpJYYsbaVzPsAk5aOmjSEM-1EVSHe1olTJ60Z5sZonOjRep_Q8Z9jtlf35ZACYsaeW-xl9iFy2n3g5dR1vS49DgOXKwU0VtzvaxNUqt6o1s4SXgHAB7_iSZuiVBBAnLQPptwuLisFZpMRTzK9ajoMTxGyAY83rcr3d4EU2ygxGS6cw7iPOXsT-SJLM9_ZAUjHDPqFiAQBzXvyDXUt5F3ljNOHcl9DkvrmoGxEQIH5rg' },
                            { name: 'Truffle Honey Margherita', rev: '630.00', orders: 35, growth: '+5%', w: '70%', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOz-4bcfIiEg-gR9hgCk1-mZGLAeYNYnkQyAdQethXA_0QFwHlN4CkQQB7boYCLWJghXtA-8Q1UfZ6K7y2Ai2TjHvAUyAM7b3Kpk0r1IG-jZUwLHqVfKLPffnowun8YwEkEGzm5agwI-3RMtrvqq2rnLbx-nt8BF0Dtw_MRmVKG4HQvRRGBk2-c4K2A7BOvj0zclDWK3XIQ5mlPHcaC3fk1XGdPDGvzM_jLpQNcKjN6GTrJJvcs55D5oRnIhxxXREmPLs4F5VbIV0' },
                            { name: 'Artisan Pastry Box (4)', rev: '448.00', orders: 28, growth: '-2%', w: '55%', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDosjHvUiOcE9tTOwajfSo83jTnI3f4V5Z8qAp2lz6orlESjNxeEp_SyubpHPpdcXJ2v1xoL_G08VK4iM2YNZ8r1f2Kbsj-dXs_El-gJNi9OatxAXd_rdtWrnDilOX5u0SHoBVdouLZKRwoQF6fKL05-Lrp-HIkjNnQ2IWug7TDo7sxWeTH1j11CQX7VOEN59t9-BftIzNlgLmKw242iAJ9il8p9qvxkdfC8ryp7iXNKG5XLYVIn9HJxN0_f8JK9b2r7VB6MEHJyVM' },
                        ].map(item => (
                            <div key={item.name} className="group flex items-center gap-4 bg-surface-container-lowest p-4 rounded-2xl transition-all hover:bg-secondary-container/20">
                                <img src={item.img} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                                <div className="flex-1">
                                    <h4 className="font-headline font-bold text-lg text-on-surface">{item.name}</h4>
                                    <p className="text-xs text-on-surface-variant mb-2">{item.orders} orders today • ${item.rev} revenue</p>
                                    <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-primary h-full rounded-full" style={{ width: item.w }}></div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`font-bold text-sm ${item.growth.includes('-') ? 'text-error' : 'text-tertiary'}`}>{item.growth}</span>
                                    <p className="text-[10px] font-bold text-on-surface-variant uppercase">Growth</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Active Orders Quick View */}
                <section className="lg:col-span-1">
                    <div className="bg-surface-container p-6 rounded-3xl h-full flex flex-col">
                        <h3 className="text-xl font-bold tracking-tight text-on-surface mb-6 border-b border-outline-variant/10 pb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Live Kitchen</h3>
                        <div className="space-y-6 flex-1">
                            {/* Live Order Placeholder Example */}
                            <div className="relative pl-4 border-l-2 border-error">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-xs font-bold text-error bg-error-container/10 px-2 py-0.5 rounded">Table 8</span>
                                    <span className="text-[10px] font-bold text-on-surface-variant">Active</span>
                                </div>
                                <h5 className="font-bold text-sm text-on-surface">Action required on active orders.</h5>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="material-symbols-outlined text-xs text-error">priority_high</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-error">Check Tracking</span>
                                </div>
                            </div>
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
