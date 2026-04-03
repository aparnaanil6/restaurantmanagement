import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Help() {
    return (
        <>
            <Head title="Help & Support - Toddy & Co Admin" />

            <div className="pb-12 max-w-4xl mx-auto">
                <div className="mb-10">
                    <h2 className="text-4xl font-extrabold text-on-surface tracking-tighter mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Help & Support</h2>
                    <p className="text-on-surface-variant font-body">Documentation and guides for using the Toddy & Co Admin Dashboard.</p>
                </div>

                <div className="space-y-8">
                    {/* Section 1 */}
                    <div className="bg-white dark:bg-stone-900 rounded-[2rem] p-8 shadow-sm border border-stone-100 dark:border-stone-800">
                        <div className="flex items-center gap-4 mb-6 border-b border-stone-100 dark:border-stone-800 pb-6">
                            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-2xl">shopping_cart</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Managing Orders</h3>
                                <p className="text-sm text-stone-500">How to handle incoming live orders</p>
                            </div>
                        </div>
                        <div className="space-y-4 text-sm text-stone-600 dark:text-stone-400">
                            <p><strong>1. Receiving Orders:</strong> New orders will appear in the "Live Orders" tab automatically. They will be marked as "New Order".</p>
                            <p><strong>2. Preparation:</strong> Click "Start Preparing" to alert the floor staff that the kitchen has begun working on the order.</p>
                            <p><strong>3. Ready & Serving:</strong> Once finished, click "Mark Ready". Finally, mark it as "Served" after it reaches the table.</p>
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div className="bg-white dark:bg-stone-900 rounded-[2rem] p-8 shadow-sm border border-stone-100 dark:border-stone-800">
                        <div className="flex items-center gap-4 mb-6 border-b border-stone-100 dark:border-stone-800 pb-6">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-2xl">restaurant_menu</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Menu Management</h3>
                                <p className="text-sm text-stone-500">Updating dishes, prices, and stock</p>
                            </div>
                        </div>
                        <div className="space-y-4 text-sm text-stone-600 dark:text-stone-400">
                            <p><strong>1. Adding Items:</strong> Use the "Add New Item" button to create a dish. You can upload an image and assign it a category.</p>
                            <p><strong>2. Availability:</strong> Use the toggle switch in the menu list to instantly set an item to "Out of Stock" if ingredients run out.</p>
                            <p><strong>3. Filtering:</strong> Use the category pills at the top to filter items by Main Course, Appetizers, etc.</p>
                        </div>
                    </div>

                    {/* Contact Support */}
                    <div className="bg-stone-100 dark:bg-stone-800 rounded-[2rem] p-8 mt-12 text-center">
                        <span className="material-symbols-outlined text-4xl text-stone-400 mb-4">support_agent</span>
                        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-2">Still need help?</h3>
                        <p className="text-sm text-stone-500 mb-6">Contact the IT team or system administrator for advanced technical issues.</p>
                        <a href="mailto:support@toddyandco.local" className="inline-block px-6 py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-bold text-sm hover:opacity-90 transition-opacity">
                            Email Support
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

Help.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
