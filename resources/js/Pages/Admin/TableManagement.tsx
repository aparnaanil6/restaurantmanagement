import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function TableManagement({ tables }: any) {
    // Generate placeholder stats or map real data
    const totalCapacity = 84; // Mocked
    const availableTables = tables ? tables.length : 12;

    return (
        <>
            <Head title="Table Management | Culinary Concierge Admin" />

            {/* Content Area */}
            <div className="pb-12">
                {/* Page Header & Global Actions */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-1">
                        <h2 className="text-4xl font-extrabold tracking-tight text-on-surface" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Floor Plan</h2>
                        <p className="text-on-surface-variant max-w-md">Manage your restaurant layout, monitor live table statuses, and generate QR menus for seamless dining.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex p-1 bg-surface-container rounded-full">
                            <button className="px-6 py-2 bg-surface-container-lowest text-on-surface font-semibold rounded-full shadow-sm text-sm">All Tables</button>
                            <button className="px-6 py-2 text-on-surface-variant font-medium rounded-full text-sm hover:bg-surface-container-high transition-colors">By Zone</button>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3 bg-[#ffd709] text-[#453900] font-bold rounded-full hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-[#ffd709]/20">
                            <span className="material-symbols-outlined">add</span>
                            <span>Add New Table</span>
                        </button>
                    </div>
                </div>

                {/* Bento Status Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
                    <div className="p-6 bg-surface-container-lowest rounded-[2rem] flex flex-col gap-2 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Total Capacity</span>
                        <span className="text-3xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{totalCapacity} Guests</span>
                    </div>
                    <div className="p-6 bg-[#e3fd74] rounded-[2rem] flex flex-col gap-2 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#516000]">Available Now</span>
                        <span className="text-3xl font-extrabold text-[#536200]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{availableTables} Tables</span>
                    </div>
                    <div className="p-6 bg-[#f2e752] rounded-[2rem] flex flex-col gap-2 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#595300]">In Service</span>
                        <span className="text-3xl font-extrabold text-[#635d00]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>08 Tables</span>
                    </div>
                    <div className="p-6 bg-error-container/10 rounded-[2rem] flex flex-col gap-2 border border-error/5 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-widest text-error">Cleaning Required</span>
                        <span className="text-3xl font-extrabold text-error" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>03 Tables</span>
                    </div>
                </div>

                {/* Table Grid (Mixing mapped real data and static template blocks for exact mockup representation) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    
                    {/* Map DB Tables if they exist */}
                    {tables && tables.length > 0 && tables.map(table => (
                        <div key={table.id} className="group bg-surface-container-lowest p-6 rounded-[2rem] hover:ring-2 ring-primary-container transition-all flex flex-col gap-6 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center border-2 border-dashed border-outline-variant/30">
                                    <span className="material-symbols-outlined text-outline-variant">qr_code_scanner</span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-bold">
                                        Available
                                    </span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table {table.table_number.toString().padStart(2, '0')}</h3>
                            </div>
                            <div className="mt-auto pt-4 flex gap-2">
                                <button className="flex-1 py-3 bg-primary-fixed text-on-primary-fixed font-bold rounded-xl text-xs hover:opacity-90 transition-opacity">Assign Guest</button>
                                <button className="px-3 py-3 bg-surface-container-low text-on-surface rounded-xl hover:bg-primary-container/20 hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Static Placeholders mimicking different statuses (Occupied, Needs Cleaning) for UI fidelity */}
                    {!tables || tables.length === 0 ? (
                        <>
                            {/* Table Card - Occupied */}
                            <div className="group bg-surface-container-lowest p-6 rounded-[2rem] hover:ring-2 ring-primary-container transition-all flex flex-col gap-6 shadow-sm">
                                <div className="flex justify-between items-start">
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center p-2" style={{ background: 'linear-gradient(135deg, #ffd709 0%, #6c5a00 100%)' }}>
                                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzdzGM3PglrzurksNBQuVyVf43sZWszdlZF9urClDzg65FRpPmQI2a-Z-LCOSN9OZIe9Q7_KPfdygp-t5ZXeR_kLpApufzZTS2cr-jBe2HY5TM-0RmYSbFb0XuodmR7rOoNvVvnSDKhKTCa6cUJOo-ZKFPR_I_VQi-6nBtEvq0A87XUgv8psuODxWr_bvAe2qMli6G2ibgiJOC97Nhz73raYKAw_JoFuQ3jChJd625G42YubHiBbrR4rHlFyDAF9QDzROjk8ARJcY" alt="Table 01 QR" className="w-full h-full rounded-sm mix-blend-multiply opacity-80" />
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                                            Occupied
                                        </span>
                                        <span className="text-[10px] text-on-surface-variant mt-1 font-medium italic">~45 mins in</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table 01</h3>
                                    <p className="text-xs text-on-surface-variant font-medium">Main Dining Area • 4 Seats</p>
                                </div>
                                <div className="mt-auto pt-4 flex gap-2">
                                    <button className="flex-1 py-3 bg-surface-container-low text-on-surface font-bold rounded-xl text-xs hover:bg-surface-container-high transition-colors">Manage</button>
                                    <button className="px-3 py-3 bg-surface-container-low text-on-surface rounded-xl hover:bg-primary-container/20 hover:text-primary transition-all">
                                        <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                                    </button>
                                </div>
                            </div>
                            
                            {/* Table Card - Needs Cleaning */}
                            <div className="group bg-surface-container-lowest p-6 rounded-[2rem] hover:ring-2 ring-primary-container transition-all flex flex-col gap-6 shadow-sm">
                                <div className="flex justify-between items-start">
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center p-2 opacity-50 grayscale" style={{ background: 'linear-gradient(135deg, #ffd709 0%, #6c5a00 100%)' }}>
                                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj5GgiwdxG4fc7siSiU7Ov8HTr5bAkuq3rXbFgfCW9ChwUKR7lUp45eolrGk_QfCq24DOEyk4bHxxdYmr-7UgCqwnfVAEObRgggZ9MUwvIL_gHQErYBTL5ds2VCw4z78Lm8gxK1ywIjXWuJJy7zyZAsRbkKnLBvBLY7h0sKWEW9NSe_bmzOCO6FOuWhLMHhElab5vdhvfrmLe0vpjYsP70Tp72twjDSO7HbySRFfzGcLJu7vsKeG2WepaH5RcHaPJ0j9AXihTIPrs" alt="Table 03 QR" className="w-full h-full rounded-sm mix-blend-multiply" />
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="bg-error-container/20 text-error px-3 py-1 rounded-full text-[10px] font-bold">
                                            Needs Cleaning
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table 03</h3>
                                    <p className="text-xs text-on-surface-variant font-medium">Booth Area • 6 Seats</p>
                                </div>
                                <div className="mt-auto pt-4 flex gap-2">
                                    <button className="flex-1 py-3 bg-surface-container text-on-surface font-bold rounded-xl text-xs hover:bg-tertiary-container hover:text-tertiary transition-all">Mark Cleaned</button>
                                    <button className="px-3 py-3 bg-surface-container-low text-on-surface rounded-xl hover:bg-primary-container/20 hover:text-primary transition-all">
                                        <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : null}

                    {/* Add Table Placeholder Card */}
                    <button className="group bg-surface-container border-2 border-dashed border-outline-variant/30 p-6 rounded-[2rem] hover:bg-surface-container-high transition-all flex flex-col items-center justify-center gap-4 text-on-surface-variant min-h-[250px] shadow-sm">
                        <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                            <span className="material-symbols-outlined text-3xl">add_circle</span>
                        </div>
                        <div className="text-center">
                            <p className="font-bold">Add New Table</p>
                            <p className="text-[10px]">Define seats and zone</p>
                        </div>
                    </button>
                </div>

                {/* Footer Section - QR Selection Preview */}
                <section className="mt-16 bg-surface-container-low rounded-[3rem] p-10 relative overflow-hidden shadow-inner">
                    <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-3xl font-extrabold leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Batch QR Generation</h3>
                            <p className="text-on-surface-variant leading-relaxed">Download a high-resolution PDF with uniquely generated QR codes for every active table. These codes link directly to your live digital menu.</p>
                            <div className="flex gap-4">
                                <button className="px-8 py-4 bg-on-surface text-surface-container-lowest font-bold rounded-full hover:bg-opacity-90 transition-all flex items-center gap-2">
                                    <span className="material-symbols-outlined">file_download</span>
                                    Download All (PDF)
                                </button>
                                <button className="px-8 py-4 bg-surface-container-highest text-on-surface font-bold rounded-full hover:bg-surface-container-high transition-all flex items-center gap-2">
                                    <span className="material-symbols-outlined">print</span>
                                    Print Labels
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-3 gap-3">
                            {/* Graphic placeholders for QR codes */}
                            {[
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuDA9vDlcNd7KpnZ-zqK-Gy8x59kCotS-wW8gz7tddqbjDkzu407A06BzXpQ3hVorWwYp0NPFnyfL4q8Hz1Rgr3eBCC9JzyFMQ193XvdSJ9Rkt8xWfHjHSLN1AMjNZSpYUk9bheaXXB6vyhxCU6gnNkDKWCoG6DUVhxM2isF2NFKmAv2467BMDeUk6GdEhMpQQmJbIpHJGk0mit1qLEifcbbYBil_eFNbPvItuAHAZ2YxAV1gw5WTrtnxBfFisadL-cxeeVj_iLbHGk",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuC7aXXENTDUtV-xYmvTdqGKx7dEWd12IqmDGd-0rMLcR3lXUfNPglaqpBkVlo8NAPdQLlcOHDHKEy1VA_db8UtSImHhqVyZxM7oDOyGQ_-073y6yywlwTmBLPSXXO2kwjiLDoP6rkrk_x7GV8riFX9EqW4JhbS57Jziiwy1DIoQAHA5QMTF-4TlWqiBUl1M0-KpbD_HmORr5CdP9rurzQG6hJA023Mse7-Sr4vKwjM6k85-AHn9ICYzBJaHGxfILolqgSCuuL4vPyE",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuB-LYISV1FobdeiG91Mk2I0ZKpEC16wNG7j4Juv0puZ3pQwgAU_N-2XcsecuokqWjyUVhW5xejWuPPSGmbVZZlWRFuOz1MYfukk_ZTHZ_yK2qSLePYh_VG79eKX9ISbtPhsBD3j1JU8bUTeCDJwbW9LMiEfO4m1SvixsMfc9cjTsDke4nwx60sNPZ99ZJ0QiWJM3fQIPxipMhZ8_GT2ZaYr0GMKaf23aHl8xxJcKUh0tBr6Gbb9OZILYYzY5cC5CagERhzfj952vfs",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuBbIobsxjWN7buD6Y52qhR5VMxKRmKPXUKI0kak6PtCUQiV8gcAPpMh9zR-pUwc35yHU9M7nEckNaYrefMLBLtbBWmJYY6XugGCxWNOZTZatvciFnLPMXC-H7kD03CldkrS2FLu1L46S2MdBC2PbD_Qcr7-ELq66n8jU4ZErfdnnSl08tLX6MDDV_i9ldlMePJIjeoRJH9AsmsYoBx6414frtrR-niGqSzbkBUA7DkZFAwg9PG19QosFYQ63j88HDPj77skvJ6_MkQ",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuCZhRJkyl1oYJH5CF1ps4HRKifNgryBCW7Pb8ijFq4LE0INLTcfHJmIInvLnhUp1OACNja52F3J5R3dOgheYBNoJ9Ok_iQjuE71ehmEtPgErrfngZjBMQ6aVsPuVgzhfAiT8N2maKW4UTZpanKm_CaUiqgookcyl6AVJbTBVq3rY03e5Gcx-NXIPenrCZLa8-KQk8ZthQ2DOgnlxqE-dk9qp7VaogzXY8YpZZz0uxAYzVQT5z1R0iSBBTw_V0AEPyQQpCUfVqmin6Y",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuAUxTLeKdinU44yEVJVTKpro8p4PtGfaZsRvdsAVCI2Pa4xRfbSNb4zoCOEQ39qBIbqU3gsHn1cy9msNWcaTaFbmywfSbCyIfSBL5BqO_MGEwDAxhKMC9JUZGRW7oyEIOmB9QMzXKiHmZnecHo_xeqj_WPVMs9fQw9OLO6ON8MfLRRSPDkfPPm6K2SK3bkp5desWwSnZGjTXuOvATomz9PksQHb9JlRULoRaXWb7mqaLa2UheFEZGHg88w6iZQrY3523mIVb4qK4hQ"
                            ].map((img, index) => (
                                <div key={index} className={`aspect-square bg-surface-container-lowest p-3 rounded-2xl shadow-sm transition-transform hover:rotate-0 ${
                                    index === 0 ? 'rotate-3 opacity-60' :
                                    index === 1 ? 'bg-primary-container -rotate-6' :
                                    index === 2 ? 'rotate-12 opacity-60' :
                                    index === 3 ? '-rotate-2 opacity-60' :
                                    index === 4 ? 'rotate-6 opacity-60' :
                                    '-rotate-12 opacity-60'
                                }`}>
                                    <img src={img} alt={`Preview ${index + 1}`} className="w-full h-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Artistic Background Element */}
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
                </section>
            </div>
        </>
    );
}

TableManagement.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
