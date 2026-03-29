import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function MenuManagement({ menuItems, categories, stats }: any) {
    const [filter, setFilter] = useState('All Items');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        price: '',
        category_id: '',
        availability: true,
        estimated_time: 15,
        image: null as File | null,
    });

    const openAddModal = () => {
        setEditingItem(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (item: any) => {
        setEditingItem(item);
        setData({
            name: item.name,
            description: item.description,
            price: item.price,
            category_id: item.category_id || '',
            availability: item.availability,
            estimated_time: item.estimated_time || 15,
            image: null, // Don't prepopulate file inputs
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingItem) {
            post(route('admin.menu.update', editingItem.id), {
                forceFormData: true,
                onSuccess: () => closeModal()
            });
        } else {
            post(route('admin.menu.store'), {
                forceFormData: true,
                onSuccess: () => closeModal()
            });
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        reset();
    };

    return (
        <>
            <Head title="Menu Management | Toddy & Co Admin" />

            {/* Content Canvas */}
            <div className="pb-12">
                {/* Page Header Section */}
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-4xl font-extrabold text-on-surface tracking-tighter mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Menu Management</h2>
                        <p className="text-on-surface-variant font-body">Curate your culinary offerings and adjust live availability.</p>
                    </div>
                    <button onClick={openAddModal} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-[#453900] rounded-full font-bold shadow-lg hover:shadow-[#ffd709]/20 transition-all active:scale-95" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        <span className="material-symbols-outlined">add</span>
                        Add New Item
                    </button>
                </div>

                {/* Dashboard Stats Tonal Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Items</p>
                        <p className="text-3xl font-extrabold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.totalCount || 0}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Active Now</p>
                        <p className="text-3xl font-extrabold text-tertiary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.activeCount || 0}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Drafts</p>
                        <p className="text-3xl font-extrabold text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.draftCount || 0}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-3xl">
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Categories</p>
                        <p className="text-3xl font-extrabold text-secondary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.categoryCount || 0}</p>
                    </div>
                </div>

                {/* Menu Table Container */}
                <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-sm">
                    <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container overflow-x-auto">
                        <div className="flex gap-4 min-w-max">
                            {['All Items', 'Main Course', 'Appetizers', 'Wine List'].map(cat => (
                                <button key={cat} onClick={() => setFilter(cat)} className={"px-4 py-2 rounded-full text-xs font-bold transition-colors " + (filter === cat ? "bg-secondary-container text-on-secondary-container" : "hover:bg-surface-container text-on-surface-variant") }>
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
                                {menuItems?.data && menuItems.data.length > 0 ? (
                                    menuItems.data.map((item: any) => (
                                        <tr key={item.id} className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className={"w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 " + (!item.availability ? 'grayscale opacity-60' : '')}>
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
                                                    <button onClick={() => openEditModal(item)} className="p-2 text-on-surface-variant hover:bg-white hover:shadow-sm rounded-lg transition-all">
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
                                    <tr>
                                        <td colSpan={5} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center">
                                                <span className="material-symbols-outlined text-5xl text-on-surface-variant/20 mb-4">restaurant_menu</span>
                                                <p className="font-headline font-bold text-lg text-on-surface-variant mb-1">No menu items yet</p>
                                                <p className="text-sm text-on-surface-variant/60">Click "Add New Item" to start building your menu.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination/Footer */}
                    <div className="px-8 py-6 border-t border-surface-container flex items-center justify-between">
                        <p className="text-xs text-on-surface-variant font-medium">
                            Showing {menuItems?.from || 0} to {menuItems?.to || 0} of {menuItems?.total || 0} items
                        </p>
                        <div className="flex gap-1">
                            {menuItems?.links && menuItems.links.map((link: any, index: number) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs transition-colors ${link.active ? 'bg-primary-container text-on-primary-container font-bold' : 'hover:bg-surface-container font-medium text-on-surface'} ${(link.url === null) ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label.replace('&laquo;', '<span class="material-symbols-outlined text-lg">chevron_left</span>').replace('&raquo;', '<span class="material-symbols-outlined text-lg">chevron_right</span>') }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Action Sidebar / Recent Activity */}
                <div className="mt-12">
                    <div className="bg-surface-container-high p-8 rounded-[2rem] w-full">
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

            {/* Add/Edit Item Modal */}
            <Modal show={isModalOpen} onClose={closeModal} maxWidth="xl">
                <form onSubmit={submit} className="p-6 max-h-[85vh] overflow-y-auto w-full">
                    <h2 className="text-2xl font-extrabold text-on-surface mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="name">Dish Name</InputLabel>
                            <TextInput
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full"
                                isFocused={true}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="description">Description</InputLabel>
                            <textarea
                                id="description"
                                name="description"
                                value={data.description}
                                rows={3}
                                className="mt-1 block w-full border-gray-300 focus:border-[#ffd709] focus:ring-[#ffd709] rounded-xl shadow-sm bg-surface-container-lowest"
                                onChange={(e) => setData('description', e.target.value)}
                            ></textarea>
                            <InputError message={errors.description} className="mt-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <InputLabel htmlFor="price">Price ($)</InputLabel>
                                <TextInput
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    name="price"
                                    value={data.price}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('price', e.target.value)}
                                />
                                <InputError message={errors.price} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="category_id">Category</InputLabel>
                                <select
                                    id="category_id"
                                    name="category_id"
                                    value={data.category_id}
                                    className="mt-1 block w-full border-gray-300 focus:border-[#ffd709] focus:ring-[#ffd709] rounded-xl shadow-sm bg-surface-container-lowest py-2"
                                    onChange={(e) => setData('category_id', e.target.value)}
                                >
                                    <option value="">Select Category</option>
                                    {categories?.map((cat: any) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                <InputError message={errors.category_id} className="mt-2" />
                            </div>
                        </div>

                        <div>
                            <InputLabel htmlFor="estimated_time">Estimated Time (mins)</InputLabel>
                            <TextInput
                                id="estimated_time"
                                type="number"
                                name="estimated_time"
                                min="1"
                                value={data.estimated_time}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('estimated_time', parseInt(e.target.value) || 15)}
                            />
                            <InputError message={errors.estimated_time} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="image">Image File (Optional)</InputLabel>
                            {editingItem && editingItem.image_path && (
                                <div className="mb-2 mt-1">
                                    <p className="text-xs text-on-surface-variant mb-1">Current Image:</p>
                                    <img src={editingItem.image_path} alt="Current" className="w-20 h-20 object-cover rounded-lg border border-outline-variant/30" />
                                </div>
                            )}
                            <input
                                id="image"
                                type="file"
                                name="image"
                                accept="image/*"
                                className="mt-1 block w-full text-sm text-on-surface file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-surface-container-high file:text-on-surface hover:file:bg-surface-container"
                                onChange={(e) => setData('image', e.target.files ? e.target.files[0] : null)}
                            />
                            <InputError message={errors.image} className="mt-2" />
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/20">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={data.availability} 
                                    onChange={(e) => setData('availability', e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-surface-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
                            </label>
                            <span className="text-sm font-bold text-on-surface">Available on Menu</span>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-outline-variant/10">
                        <SecondaryButton onClick={closeModal} disabled={processing}>
                            Cancel
                        </SecondaryButton>
                        <PrimaryButton disabled={processing} className="bg-primary hover:bg-primary/90 text-on-primary">
                            {editingItem ? 'Save Changes' : 'Save Menu Item'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </>
    );
}

MenuManagement.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
