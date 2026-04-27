import React, { useState } from 'react';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: string | number;
    image_path?: string;
    availability: boolean;
    estimated_time?: number;
    category_id?: number | string;
    category?: { name: string };
}

interface Category {
    id: number;
    name: string;
}

interface MenuPaginated {
    data: MenuItem[];
    from?: number;
    to?: number;
    total: number;
    links: any[];
}

interface Stats {
    totalCount: number;
    activeCount: number;
    draftCount: number;
    categoryCount: number;
}

interface Change {
    type: string;
    message: string;
    time: string;
    color: string;
}

export default function MenuManagement({ menuItems, categories, stats, recentChanges, filters }: {
    menuItems: MenuPaginated,
    categories: Category[],
    stats: Stats,
    recentChanges: Change[],
    filters?: { search?: string }
}) {
    const { url } = usePage();
    const currentParams = new URLSearchParams(url.split('?')[1]);
    const initialFilter = currentParams.get('category') || 'All Items';
    const [filter, setFilter] = useState(initialFilter);
    const [searchQuery, setSearchQuery] = useState(filters?.search || '');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deletingItem, setDeletingItem] = useState<any>(null);
    const [togglingId, setTogglingId] = useState<number | null>(null);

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

    const handleDelete = () => {
        if (!deletingItem) return;

        router.delete((window as any).route('admin.menu.destroy', deletingItem.id), {
            preserveScroll: true,
            onSuccess: () => {
                setIsDeleteModalOpen(false);
                setDeletingItem(null);
            }
        });
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingItem) {
            router.post((window as any).route('admin.menu.update', editingItem.id), {
                ...data,
                _method: 'patch',
            }, {
                forceFormData: true,
                onSuccess: () => closeModal()
            });
        } else {
            post((window as any).route('admin.menu.store'), {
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

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get((window as any).route('admin.menu'), { search: searchQuery, category: filter === 'All Items' ? null : filter }, { preserveState: true, replace: true });
    };

    return (
        <>
            <Head title="Menu Management | Toddy & Co Admin" />

            {/* Content Canvas */}
            <div className="pb-12">
                {/* Page Header Section */}
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-2xl font-extrabold text-on-surface tracking-tighter mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Menu Management</h2>
                        <p className="text-on-surface-variant font-body">Curate your culinary offerings and adjust live availability.</p>
                    </div>
                    <form onSubmit={handleSearch} className="relative w-full max-w-md hidden md:flex items-center bg-white pl-4 pr-1 py-1 mr-2 rounded-xl shadow-sm group border border-transparent focus-within:border-primary/20 transition-all">
                        <input
                            type="text"
                            placeholder="Search menu..."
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
                                        router.get((window as any).route('admin.menu'), { category: filter === 'All Items' ? null : filter }, { preserveState: true, replace: true });
                                    }}
                                    className="p-1 hover:bg-stone-100 rounded-full text-stone-400 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-xs">close</span>
                                </button>
                            )}
                            <button type="submit" className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded-lg transition-all active:scale-95 shadow-sm hover:shadow-primary/20">
                                <span className="material-symbols-outlined text-sm">search</span>
                            </button>
                        </div>
                    </form>
                    <button onClick={openAddModal} className="flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-[#453900] rounded-full font-bold shadow-lg hover:shadow-[#ffd709]/20 transition-all active:scale-95" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        <span className="material-symbols-outlined">add</span>

                    </button>
                </div>
            </div>

            {/* Dashboard Stats Tonal Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-surface-container-low p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">Total Items</p>
                    <p className="text-xl font-extrabold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.totalCount || 0}</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">Active Now</p>
                    <p className="text-xl font-extrabold text-tertiary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.activeCount || 0}</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">Drafts</p>
                    <p className="text-xl font-extrabold text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.draftCount || 0}</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-2xl">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-0.5">Categories</p>
                    <p className="text-xl font-extrabold text-secondary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stats?.categoryCount || 0}</p>
                </div>
            </div>

            {/* Menu Table Container */}
            <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-sm">
                <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container overflow-x-auto">
                    <div className="flex gap-4 min-w-max">
                        {['All Items', ...(categories?.map((c: any) => c.name) || [])].map((cat: string) => (
                            <button key={cat} onClick={() => {
                                setFilter(cat);
                                router.get((window as any).route('admin.menu'), cat === 'All Items' ? {} : { category: cat }, { preserveState: true, replace: true });
                            }} className={"px-4 py-2 rounded-full text-xs font-bold transition-colors " + (filter === cat ? "bg-secondary-container text-on-secondary-container" : "hover:bg-surface-container text-on-surface-variant")}>
                                {cat}
                            </button>
                        ))}
                    </div>
                    <button className="hidden items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-lg">filter_list</span>
                        <span className="text-xs font-bold">Filter</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-surface-container/30">
                                <th className="px-8 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Item Detail</th>
                                <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Category</th>
                                <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Price</th>
                                <th className="px-6 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Availability</th>
                                <th className="px-8 py-3 text-[9px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-container">
                            {menuItems?.data && menuItems.data.length > 0 ? (
                                menuItems.data.map((item: any) => (
                                    <tr key={item.id} className="hover:bg-surface-container-low transition-colors group">
                                        <td className="px-8 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className={"w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 " + (!item.availability ? 'grayscale opacity-60' : '')}>
                                                    {item.image_path ? (
                                                        <img src={item.image_path} alt={item.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full bg-stone-200"></div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-[13px] font-bold text-on-surface group-hover:text-primary transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.name}</p>
                                                    <p className="text-[10px] text-on-surface-variant line-clamp-1 max-w-xs">{item.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-3">
                                            <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-md text-[9px] font-bold uppercase tracking-tighter">{item.category?.name || 'Uncategorized'}</span>
                                        </td>
                                        <td className="px-6 py-3">
                                            <p className="text-xs font-bold text-primary" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>${Number(item.price).toFixed(2)}</p>
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="flex items-center gap-3">
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        className="sr-only peer"
                                                        checked={item.availability}
                                                        disabled={togglingId === item.id}
                                                        onChange={(e) => {
                                                            setTogglingId(item.id);
                                                            router.post((window as any).route('admin.menu.update', item.id), {
                                                                _method: 'patch',
                                                                name: item.name,
                                                                description: item.description,
                                                                price: item.price,
                                                                category_id: item.category_id || null,
                                                                availability: e.target.checked
                                                            }, {
                                                                preserveScroll: true,
                                                                onFinish: () => setTogglingId(null)
                                                            })
                                                        }}
                                                    />
                                                    <div className={"w-11 h-6 bg-surface-container rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary " + (togglingId === item.id ? "opacity-50" : "")}></div>
                                                </label>
                                                {togglingId === item.id && (
                                                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-8 py-3 text-right">
                                            <div className="flex justify-end gap-1">
                                                <button onClick={() => openEditModal(item)} className="p-1.5 text-on-surface-variant hover:bg-white hover:shadow-sm rounded-md transition-all">
                                                    <span className="material-symbols-outlined text-lg">edit</span>
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setDeletingItem(item);
                                                        setIsDeleteModalOpen(true);
                                                    }}
                                                    className="p-1.5 text-error hover:bg-error-container/10 rounded-md transition-all"
                                                >
                                                    <span className="material-symbols-outlined text-lg">delete</span>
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
                    <div className="flex gap-8">
                        {menuItems?.links && menuItems.links.map((link: any, index: number) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
                                className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs transition-colors ${link.active ? 'bg-primary-container text-on-primary-container font-bold' : 'hover:bg-surface-container font-medium text-on-surface'} ${(link.url === null) ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label.replace('&laquo;', '<span class="material-symbols-outlined text-sm leading-none mt-[2px]">chevron_left</span>').replace('&raquo;', '<span class="material-symbols-outlined text-sm leading-none mt-[2px]">chevron_right</span>') }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Action Sidebar / Recent Activity */}
            <div className="mt-8">
                <div className="bg-surface-container-high p-6 rounded-[1.5rem] w-full">
                    <h3 className="text-lg font-extrabold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Changes</h3>
                    <div className="space-y-6">
                        {recentChanges && recentChanges.length > 0 ? (
                            recentChanges.map((change: any, i: number) => (
                                <div key={i} className="flex gap-3">
                                    <div className={`w-2 h-2 rounded-full ${change.color} mt-1.5 flex-shrink-0`}></div>
                                    <div>
                                        <p className="text-sm font-bold leading-tight">{change.type}</p>
                                        <p className="text-xs text-on-surface-variant">{change.message}</p>
                                        <p className="text-[10px] text-outline mt-1 uppercase font-bold tracking-tighter">{change.time}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-xs text-on-surface-variant">No recent changes.</p>
                        )}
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
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden">

                        {/* Top Accent */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-error"></div>

                        <div className="flex flex-col items-center text-center">

                            {/* Icon */}
                            <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-3xl">delete</span>
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 mb-2"
                                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Delete Item
                            </h3>

                            {/* Message */}
                            <p className="text-stone-500 dark:text-stone-400 mb-8">
                                Are you sure you want to delete
                                <span className="font-bold text-stone-800 dark:text-stone-200"> {deletingItem?.name} </span>?
                                This action cannot be undone.
                            </p>

                            {/* Actions */}
                            <div className="flex gap-4 w-full">
                                <button
                                    onClick={() => {
                                        setIsDeleteModalOpen(false);
                                        setDeletingItem(null);
                                    }}
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-error text-white hover:bg-error/90 transition-colors shadow-lg shadow-error/20"
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

MenuManagement.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
