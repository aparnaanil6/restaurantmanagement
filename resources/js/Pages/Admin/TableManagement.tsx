import React, { useEffect, useMemo, useState } from 'react';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';

const statusStyles: Record<string, string> = {
    available: 'bg-emerald-100 text-emerald-700',
    occupied: 'bg-amber-100 text-amber-700',
    cleaning: 'bg-error-container/20 text-error',
};

const statusText: Record<string, string> = {
    available: 'Available',
    occupied: 'Occupied',
    cleaning: 'Cleaning Needed',
};

export default function TableManagement({ tables = [], stats = {} }: any) {
    const { flash } = usePage().props as any;

    const [showAddModal, setShowAddModal] = useState(false);
    const [localTableNumber, setLocalTableNumber] = useState('');
    const [localTableCapacity, setLocalTableCapacity] = useState(4);

    const { data, setData, post, processing, errors, reset } = useForm({
        table_number: '',
        capacity: 4,
        status: 'available',
    });

    useEffect(() => {
        if (flash?.success) setShowAddModal(false);
    }, [flash]);

    const totalCapacity = stats?.total_capacity ?? tables.reduce((sum: number, t: any) => sum + (t.capacity || 4), 0);
    const available = stats?.available ?? tables.filter((t: any) => t.status === 'available').length;
    const occupied = stats?.occupied ?? tables.filter((t: any) => t.status === 'occupied').length;
    const cleaning = stats?.cleaning ?? tables.filter((t: any) => t.status === 'cleaning').length;
    const totalTables = stats?.total_tables ?? tables.length;

    const handleCreateTable = (event: React.FormEvent) => {
        event.preventDefault();

        post('/dashboard/tables', {
            onSuccess: () => {
                reset();
                setLocalTableNumber('');
                setLocalTableCapacity(4);
                setShowAddModal(false);
            }
        });
    };


    const getQRCodeUrl = (table: any) => {
        const base = typeof window !== 'undefined' ? window.location.origin : '';
        return `${base}/?table=${encodeURIComponent(table.table_number)}`;
    };

    const downloadQRCodeImage = async (table: any) => {
        try {
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(getQRCodeUrl(table))}`;
            const response = await fetch(qrUrl);
            if (!response.ok) {
                throw new Error('Failed to generate QR image');
            }
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `table-${table.table_number}-qr.png`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('QR download failed', error);
            alert('QR download failed. Please try again.');
        }
    };

    return (
        <>
            <Head title="Table Management | Toddy & Co Admin" />

            <div className="pb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div className="space-y-0.5">
                        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Floor Plan</h2>
                        <p className="text-on-surface-variant max-w-md text-sm">Manage your restaurant layout, monitor live table statuses, and generate QR links.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-5 py-2.5 bg-[#ffd709] text-[#453900] font-bold rounded-full hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-[#ffd709]/20 text-sm">
                            <span className="material-symbols-outlined text-base">add</span>
                            <span>Add Table</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
                    <div className="p-4 bg-surface-container-lowest rounded-2xl flex flex-col gap-1 shadow-sm">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Capacity</span>
                        <span className="text-xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{totalCapacity} Guests</span>
                    </div>
                    <div className="p-4 bg-[#e3fd74] rounded-2xl flex flex-col gap-1 shadow-sm">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#516000]">Available</span>
                        <span className="text-xl font-extrabold text-[#536200]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{available} Tables</span>
                    </div>
                    <div className="p-4 bg-[#f2e752] rounded-2xl flex flex-col gap-1 shadow-sm">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#595300]">In Service</span>
                        <span className="text-xl font-extrabold text-[#635d00]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{occupied} Tables</span>
                    </div>
                    {/* <div className="p-4 bg-error-container/10 rounded-2xl flex flex-col gap-1 border border-error/5 shadow-sm">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-error">Cleaning Required</span>
                        <span className="text-xl font-extrabold text-error" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cleaning} Tables</span>
                    </div> */}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tables.map((table: any) => (
                        <div key={table.id} className="bg-surface-container-lowest p-5 rounded-2xl hover:ring-2 ring-primary-container transition-all flex flex-col gap-4 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-outline-variant overflow-hidden">
                                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(getQRCodeUrl(table))}`} alt={`Table ${table.table_number} QR`} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${statusStyles[table.status] ?? 'bg-surface-container text-on-surface'}`}>
                                        {statusText[table.status] ?? table.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table {table.table_number.toString().padStart(2, '0')}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3 items-center">
                                <label className="text-xs font-bold text-on-surface-variant">Current Status:</label>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${statusStyles[table.status] ?? 'bg-surface-container text-on-surface'}`}>
                                    {statusText[table.status] ?? table.status}
                                </span>
                            </div>

                            <div className="mt-auto pt-4 flex flex-col gap-2">
                                <button
                                    type="button"
                                    onClick={() => downloadQRCodeImage(table)}
                                    className="py-2 bg-[#ffd709] text-[#453900] rounded-xl hover:opacity-90 transition-all text-xs flex items-center justify-center gap-2 font-bold"
                                >
                                    <span className="material-symbols-outlined">file_download</span>
                                    Download QR Code
                                </button>
                            </div>
                        </div>
                    ))}

                    <button onClick={() => setShowAddModal(true)} className="group bg-surface-container border-2 border-dashed border-outline-variant/30 p-5 rounded-2xl hover:bg-surface-container-high transition-all flex flex-col items-center justify-center gap-3 text-on-surface-variant min-h-[180px] shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                            <span className="material-symbols-outlined text-2xl">add_circle</span>
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-sm">Add New Table</p>
                            <p className="text-[9px]">Define seats and status</p>
                        </div>
                    </button>
                </div>
            </div>

            <Modal show={showAddModal} onClose={() => setShowAddModal(false)} maxWidth="md">
                <form onSubmit={handleCreateTable} className="p-6">
                    <h3 className="text-2xl font-extrabold mb-4">Add New Table</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold mb-1">Table Number</label>
                            <input
                                className="w-full rounded-lg border p-3"
                                value={data.table_number}
                                onChange={(e) => setData('table_number', e.target.value)}
                                placeholder="T01"
                            />
                            {errors.table_number && <div className="text-xs text-error mt-1">{errors.table_number}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-1">Capacity</label>
                            <input
                                type="number"
                                className="w-full rounded-lg border p-3"
                                value={data.capacity}
                                onChange={(e) => setData('capacity', Number(e.target.value))}
                                min={1}
                                max={20}
                            />
                            {errors.capacity && <div className="text-xs text-error mt-1">{errors.capacity}</div>}
                        </div>


                        <button type="submit" disabled={processing} className="w-full bg-primary text-on-primary px-4 py-3 rounded-full font-bold disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                            {processing ? (
                                <>
                                    <span className="animate-spin material-symbols-outlined">hourglass_top</span>
                                    Adding Table...
                                </>
                            ) : (
                                'Add Table'
                            )}
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    );
}

TableManagement.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
