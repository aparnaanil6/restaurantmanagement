import { Head, Link, route, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Welcome() {
    const { table_number: tableNumberProp, table_status: statusProp } = usePage().props as any;
    const [tableNumber, setTableNumber] = useState('T01');
    const [tableStatus, setTableStatus] = useState('available');

    useEffect(() => {
        const existingTable = typeof window !== 'undefined' ? localStorage.getItem('table_number') : null;

        if (tableNumberProp) {
            setTableNumber(tableNumberProp);
            localStorage.setItem('table_number', tableNumberProp);
        } else if (existingTable) {
            setTableNumber(existingTable);
        } else {
            setTableNumber('T01');
            localStorage.setItem('table_number', 'T01');
        }

        if (statusProp) {
            setTableStatus(statusProp);
        }
    }, [tableNumberProp, statusProp]);

    const menuLink = route('menu.index', { table: tableNumber });

    return (
        <>
            <Head title="Welcome | Toddy & Co" />
            <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-surface text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
                <div className="absolute inset-0 z-0">
                    <img
                        alt="Modern restaurant interior with warm lighting"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzL0slFUYqfumrRTXqbJR1wxUoE2KWdEMB-14cUE9OBSt-V-JgVsCYAT66p8Au_GteZcywMgeYeRNK4Ouq6X3_ZbyLN5sqvYMrDGaEXQl9QsHKhgoERj9WwjxxQcAkNsayUPL5RYIMqwLq1mu1xBxIMIG6euJv0VTCdD4QLy26EghmgKavAnsQrmQAuhbgiW0jb3ADVRrLajQTBQLFPSZTaSiZepZoShQN-lC8aIC2aSvZZNuaVvONK-20fLqBm0eK9IQOtbJKPWY"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#2f2e2e66] to-[#2f2e2ebb]"></div>
                </div>

                <div className="relative z-10 w-full max-w-xl px-6 flex flex-col items-center text-center">
                    <div className="mb-12 animate-fade-in">
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-primary-fixed uppercase tracking-[0.3em] text-xs font-bold">Indian Inspired Dining</span>
                            <h2 className="text-4xl md:text-5xl font-black text-surface-container-lowest tracking-tighter" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                Toddy & Co
                            </h2>
                        </div>
                    </div>

                    <div className="space-y-6 mb-16">
                        <h1 className="text-6xl md:text-8xl font-extrabold text-surface-container-lowest tracking-tight leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            Welcome
                        </h1>
                        <div className="inline-flex items-center gap-3 bg-surface-container-lowest/10 backdrop-blur-xl px-6 py-3 rounded-full border border-surface-container-lowest/20">
                            <span className="material-symbols-outlined text-primary-fixed">restaurant</span>
                            <span className="text-surface-container-lowest font-headline font-semibold tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Table: {tableNumber}</span>
                            <span className={`ml-3 px-2 py-1 rounded-full text-xs font-bold ${tableStatus === 'available' ? 'bg-emerald-100 text-emerald-700' : tableStatus === 'occupied' ? 'bg-amber-100 text-amber-700' : 'bg-error-container/20 text-error'}`}>
                                {tableStatus.charAt(0).toUpperCase() + tableStatus.slice(1)}
                            </span>
                        </div>
                    </div>

                    <div className="w-full space-y-4">
                        <Link href={menuLink} className={`w-full group relative overflow-hidden py-5 px-8 rounded-full font-headline font-extrabold text-lg transition-all active:scale-95 shadow-2xl shadow-primary/20 flex items-center justify-center gap-2 ${tableStatus !== 'available' ? 'bg-surface-container text-on-surface-variant pointer-events-none opacity-50' : 'bg-primary-fixed text-on-primary-fixed'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            <div className="absolute inset-0 bg-gradient-to-br from-[#ffd709] to-[#6c5a00] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Start Ordering
                                <span className="material-symbols-outlined text-xl">arrow_forward</span>
                            </span>
                        </Link>
                        {tableStatus !== 'available' ? (
                            <p className="text-error text-sm font-medium">This table is not available right now, please ask staff to assign an available table.</p>
                        ) : (
                            <p className="text-surface-container-lowest/60 text-sm font-medium">Explore our modern Indian-inspired menu</p>
                        )}
                    </div>
                </div>

                <footer className="absolute bottom-0 left-0 w-full z-10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-8">
                        <button className="flex items-center gap-2 text-surface-container-lowest/70 hover:text-surface-container-lowest transition-colors text-xs font-semibold uppercase tracking-widest">
                            <span className="material-symbols-outlined text-base">language</span>
                            English (US)
                        </button>
                        <button className="flex items-center gap-2 text-surface-container-lowest/70 hover:text-surface-container-lowest transition-colors text-xs font-semibold uppercase tracking-widest">
                            <span className="material-symbols-outlined text-base">accessibility_new</span>
                            Accessibility
                        </button>
                    </div>
                    <div className="flex items-center gap-6">
                        <a className="text-surface-container-lowest/40 hover:text-surface-container-lowest transition-colors" href="#">
                            <span className="material-symbols-outlined text-xl">info</span>
                        </a>
                        <a className="text-surface-container-lowest/40 hover:text-surface-container-lowest transition-colors" href="#">
                            <span className="material-symbols-outlined text-xl">help</span>
                        </a>
                    </div>
                </footer>

                <div className="absolute top-8 right-8 z-10">
                    <div className="w-12 h-12 rounded-full border border-surface-container-lowest/20 flex items-center justify-center backdrop-blur-md">
                        <span className="material-symbols-outlined text-surface-container-lowest">wifi</span>
                    </div>
                </div>
                <div className="fixed top-1/2 -left-24 w-64 h-64 bg-primary-fixed/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="fixed bottom-1/2 -right-24 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
            </main>
        </>
    );
}
