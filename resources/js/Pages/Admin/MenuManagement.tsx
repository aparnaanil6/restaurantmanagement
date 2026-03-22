```javascript
import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function MenuManagement({ menuItems }: any) {
    const [filter, setFilter] = useState('All Items');

    // Aggregate category counts for dashboard stats natively, or use static placeholders
    const activeCount = menuItems ? menuItems.filter(i => i.availability).length : 72;
    const totalCount = menuItems ? menuItems.length : 84;

    return (
        <>
            <Head title="Menu Management | Culinary Concierge Admin" />

            {/* Content Canvas */}
            <div className="pb-12">
                {/* Page Header Section */}
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-4xl font-extrabold text-on-surface tracking-tighter mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Menu Management</h2>
                        <p className="text-on-surface-variant font-body">Curate your culinary offerings and adjust live availability.</p>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-[#453900] rounded-full font-bold shadow-lg hover:shadow-[#ffd709]/20 transition-all active:scale-95" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        <span className="material-symbols-outlined">add</span>
                        Add New Item
                    </button>
                </div>

                {/* Dashboard Stats Tonal Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Items</p>
                        <p className="text-3xl font-extrabold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{totalCount}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Active Now</p>
                        <p className="text-3xl font-extrabold text-tertiary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{activeCount}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Drafts</p>
                        <p className="text-3xl font-extrabold text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>12</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Categories</p>
                        <p className="text-3xl font-extrabold text-secondary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>6</p>
                    </div>
                </div>

                {/* Menu Table Container */}
                <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-sm">
                    <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container overflow-x-auto">
                        <div className="flex gap-4 min-w-max">
                            {['All Items', 'Main Course', 'Appetizers', 'Wine List'].map(cat => (
                                <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${filter === cat ? 'bg-secondary-container text-on-secondary-container' : 'hover:bg-surface-container text-on-surface-variant'}` }>
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <button className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            <span className="text-xs font-bold">Filter</span>
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-surface-container/30">
                                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Item Detail</th>
                                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Category</th>
                                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Price</th>
                                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Availability</th>
                                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {items && items.length > 0 ? (
                                    items.map(item => (
                                        <tr key={item.id} className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 ${!item.availability ? 'grayscale opacity-60' : ''}`}>
                                                        {item.image_path ? (
                                                            <img src={item.image_path} alt={item.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full bg-stone-200"></div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-on-surface group-hover:text-primary transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.name}</p>
                                                        <p className="text-xs text-on-surface-variant line-clamp-1 max-w-xs">{item.description}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-lg text-[10px] font-bold uppercase tracking-tighter">{item.category?.name || 'Uncategorized'}</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="font-bold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>${Number(item.price).toFixed(2)}</p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" defaultChecked={item.availability} />
                                                    <div className="w-11 h-6 bg-surface-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
                                                </label>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button className="p-2 text-on-surface-variant hover:bg-white hover:shadow-sm rounded-lg transition-all">
                                                        <span className="material-symbols-outlined text-xl">edit</span>
                                                    </button>
                                                    <button className="p-2 text-error hover:bg-error-container/10 rounded-lg transition-all">
                                                        <span className="material-symbols-outlined text-xl">delete</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <>
                                        {/* HTML Template Example Item for mockup mapping */}
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                                                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBucJvZUEyTKuo9fHGgms1l1wbpzwT_0Bale0apMQwUanoQ-szOszKS6MFdAsfAacsHd6slnNesTziAxpCOPux456fhRdc6t4hXPwguxSKtCEvOsbHFOX1GfLQF6bcKGYzHrDFCQEZylz26qHuBH9z8C8jsbu5TcSgcy7ktZEEjFbk2SCojum_dVnZs2dI-re-1Hc5LqLLId-XOWBoND1XkD6f2otNschxG-ZhpLtIIONIE9Dn5Z_shwUBeS1lHu8xU8BSq0n6DhvY" alt="Dish Image" className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-on-surface group-hover:text-primary transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Wild Atlantic Salmon</p>
                                                        <p className="text-xs text-on-surface-variant line-clamp-1 max-w-xs">Pan-seared with lemon butter and asparagus.</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-lg text-[10px] font-bold uppercase tracking-tighter">Main Course</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="font-bold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>$34.00</p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                                    <div className="w-11 h-6 bg-surface-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
                                                </label>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button className="p-2 text-on-surface-variant hover:bg-white hover:shadow-sm rounded-lg transition-all"><span className="material-symbols-outlined text-xl">edit</span></button>
                                                    <button className="p-2 text-error hover:bg-error-container/10 rounded-lg transition-all"><span className="material-symbols-outlined text-xl">delete</span></button>
                                                </div>
                                            </td>
                                        </tr>
                                    </>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination/Footer */}
                    <div className="px-8 py-6 border-t border-surface-container flex items-center justify-between">
                        <p className="text-xs text-on-surface-variant font-medium">Showing {(items?.length) || 1} to {(items?.length) || 1} of {totalCount} items</p>
                        <div className="flex gap-1">
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"><span className="material-symbols-outlined text-lg">chevron_left</span></button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary-container text-on-primary-container font-bold text-xs">1</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container font-bold text-xs">2</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container font-bold text-xs">3</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"><span className="material-symbols-outlined text-lg">chevron_right</span></button>
                        </div>
                    </div>
                </div>

                {/* Bento-style Action Sidebar / Recent Activity */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 bg-surface-container-low p-8 rounded-[2rem] border-2 border-dashed border-outline-variant/20 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-4">
                            <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
                        </div>
                        <h3 className="font-extrabold text-lg mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>AI Menu Optimization</h3>
                        <p className="text-sm text-on-surface-variant max-w-sm">Our AI suggests promoting the 'Wild Atlantic Salmon' based on tonight's table reservations.</p>
                        <button className="mt-6 px-6 py-2 bg-on-surface text-surface rounded-full text-xs font-bold hover:bg-on-surface-variant transition-colors">View Insights</button>
                    </div>
                    <div className="bg-surface-container-high p-8 rounded-[2rem]">
                        <h3 className="font-extrabold mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Changes</h3>
                        <div className="space-y-6">
                            <div className="flex gap-3">
                                <div className="w-2 h-2 rounded-full bg-tertiary mt-1.5 flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-bold leading-tight">Price Updated</p>
                                    <p className="text-xs text-on-surface-variant">Truffle Risotto changed to $42.00</p>
                                    <p className="text-[10px] text-outline mt-1 uppercase font-bold tracking-tighter">12 mins ago</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-2 h-2 rounded-full bg-error mt-1.5 flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-bold leading-tight">Stock Alert</p>
                                    <p className="text-xs text-on-surface-variant">Wagyu Beef marked Out of Stock</p>
                                    <p className="text-[10px] text-outline mt-1 uppercase font-bold tracking-tighter">2 hours ago</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm font-bold leading-tight">New Entry</p>
                                    <p className="text-xs text-on-surface-variant">Added 'Iberico Pork Ribs' to mains</p>
                                    <p className="text-[10px] text-outline mt-1 uppercase font-bold tracking-tighter">Yesterday</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

MenuManagement.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
