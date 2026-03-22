import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Settings() {
    return (
        <>
            <Head title="Settings | Culinary Concierge Admin" />

            {/* Content Canvas */}
            <div className="pb-12 max-w-5xl mx-auto space-y-12">
                
                {/* General Settings Section */}
                <section>
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>General Information</h3>
                        <p className="text-on-surface-variant">Update your restaurant's identity and contact details.</p>
                    </div>
                    <div className="bg-surface-container-lowest rounded-3xl p-8 space-y-8 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Restaurant Name</label>
                                <input type="text" defaultValue="The Culinary Concierge" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Contact Email</label>
                                <input type="email" defaultValue="hello@culinaryconcierge.com" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Phone Number</label>
                                <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Website</label>
                                <input type="url" defaultValue="www.culinaryconcierge.com" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Financials & Localization Bento */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Financials &amp; Localization</h3>
                            <p className="text-on-surface-variant">Manage currency, taxes, and regional settings.</p>
                        </div>
                        <div className="bg-surface-container rounded-3xl p-8 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Base Currency</label>
                                <select className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container appearance-none" defaultValue="USD">
                                    <option value="USD">USD - US Dollar ($)</option>
                                    <option value="EUR">EUR - Euro (€)</option>
                                    <option value="GBP">GBP - British Pound (£)</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tax Percentage (%)</label>
                                <div className="relative">
                                    <input type="number" defaultValue="10" className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">%</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Timezone</label>
                                <select className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container appearance-none" defaultValue="GMT-5">
                                    <option value="GMT+1">GMT+1 (Berlin, Paris)</option>
                                    <option value="GMT+0">GMT+0 (London, Lisbon)</option>
                                    <option value="GMT-5">GMT-5 (New York, Toronto)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Branding</h3>
                        </div>
                        <div className="bg-primary-container/20 rounded-3xl p-8 flex-1 flex flex-col items-center justify-center text-center space-y-4 border border-primary-container/30">
                            <div className="w-20 h-20 bg-primary-container rounded-2xl flex items-center justify-center shadow-lg">
                                <span className="material-symbols-outlined text-on-primary-fixed text-4xl">palette</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Theme Preview</h4>
                                <p className="text-sm text-on-primary-fixed-variant">"Modern Savor" active</p>
                            </div>
                            <button className="mt-4 px-6 py-2 bg-primary-fixed rounded-full text-on-primary-fixed text-sm font-bold shadow-sm hover:scale-105 transition-transform">
                                Customize UI
                            </button>
                        </div>
                    </div>
                </section>

                {/* Operating Hours */}
                <section>
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Operating Hours</h3>
                        <p className="text-on-surface-variant">Set your weekly schedule and holiday closures.</p>
                    </div>
                    <div className="bg-surface-container-low rounded-3xl p-2 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                            <div className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold">Mon - Fri</span>
                                    <span className="w-3 h-3 bg-tertiary rounded-full"></span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="material-symbols-outlined text-base">schedule</span>
                                    <span>09:00 - 22:00</span>
                                </div>
                            </div>
                            <div className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col gap-4 border-2 border-primary-container">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold">Saturday</span>
                                    <span className="w-3 h-3 bg-tertiary rounded-full"></span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="material-symbols-outlined text-base">schedule</span>
                                    <span>10:00 - 23:00</span>
                                </div>
                            </div>
                            <div className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold">Sunday</span>
                                    <span className="w-3 h-3 bg-error rounded-full"></span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                                    <span className="material-symbols-outlined text-base">block</span>
                                    <span>Closed</span>
                                </div>
                            </div>
                            <div className="bg-surface p-6 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 hover:border-primary transition-colors cursor-pointer group">
                                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">add_circle</span>
                                <span className="text-xs font-bold mt-2 uppercase text-on-surface-variant">Add Special</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Account Settings */}
                <section>
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Account Security</h3>
                    </div>
                    <div className="bg-surface-container-lowest border border-surface-container rounded-3xl overflow-hidden shadow-sm">
                        <div className="p-8 flex items-center justify-between border-b border-surface-container">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-secondary">lock</span>
                                </div>
                                <div>
                                    <p className="font-bold">Password Management</p>
                                    <p className="text-sm text-on-surface-variant">Last changed 45 days ago</p>
                                </div>
                            </div>
                            <button className="px-5 py-2 bg-surface-container-high rounded-full text-sm font-semibold hover:bg-surface-container-highest transition-colors">Change Password</button>
                        </div>
                        <div className="p-8 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-tertiary-container/30 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-tertiary">shield_person</span>
                                </div>
                                <div>
                                    <p className="font-bold">Two-Factor Authentication</p>
                                    <p className="text-sm text-on-surface-variant text-tertiary">Currently Active</p>
                                </div>
                            </div>
                            <button className="px-5 py-2 bg-surface-container-high rounded-full text-sm font-semibold hover:bg-surface-container-highest transition-colors text-error">Disable</button>
                        </div>
                    </div>
                </section>

                {/* Bottom Sticky Action Bar (Simulated) */}
                <div className="flex items-center justify-between py-10">
                    <button className="text-error font-bold flex items-center gap-2 px-4 py-2 hover:bg-error/5 rounded-xl transition-colors">
                        <span className="material-symbols-outlined">delete</span>
                        Deactivate Restaurant
                    </button>
                    <div className="flex gap-4">
                        <button className="px-8 py-3 bg-surface-container-high rounded-full text-on-surface font-bold hover:bg-surface-container-highest transition-colors">Discard</button>
                        <button className="px-10 py-3 bg-gradient-to-tl from-[#6c5a00] to-[#ffd709] rounded-full text-[#453900] font-bold shadow-[0_10px_30px_-10px_rgba(108,90,0,0.3)] hover:scale-105 transition-all">
                            Save All Changes
                        </button>
                    </div>
                </div>

                {/* Footer Tonal Hint */}
                <footer className="mt-auto pt-8 border-t border-surface-container text-center">
                    <p className="text-xs text-on-surface-variant font-medium opacity-60">© 2024 Culinary Concierge Ltd. All Rights Reserved.</p>
                </footer>
            </div>
        </>
    );
}

Settings.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
