import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { url } = usePage();
    const user = usePage().props.auth.user;

    const navItems = [
        { name: 'Dashboard', icon: 'dashboard', href: route('admin.dashboard'), active: url.startsWith('/admin/dashboard') },
        { name: 'Orders', icon: 'shopping_cart', href: route('admin.orders'), active: url.startsWith('/admin/orders') },
        { name: 'Menu', icon: 'restaurant_menu', href: route('admin.menu'), active: url.startsWith('/admin/menu') },
        { name: 'Tables', icon: 'table_restaurant', href: route('admin.tables'), active: url.startsWith('/admin/tables') },
        { name: 'Settings', icon: 'settings', href: route('admin.settings'), active: url.startsWith('/admin/settings') },
    ];

    return (
        <div className="bg-surface text-on-surface font-body min-h-screen">
            {/* SideNavBar */}
            <aside className="fixed left-0 top-0 h-full flex flex-col p-4 gap-2 w-64 border-r border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 z-50">
                <div className="mb-8 px-4">
                    <h1 className="text-lg font-extrabold text-stone-900 dark:text-stone-50 tracking-tighter" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Toddy & Co</h1>
                    <p className="text-xs text-stone-500 font-medium uppercase tracking-widest">Staff Portal</p>
                </div>
                
                <nav className="flex flex-col gap-1">
                    {navItems.map(item => (
                        <Link 
                            key={item.name}
                            href={item.href}
                            prefetch
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:translate-x-1 duration-200 font-headline text-sm font-semibold ${
                                item.active 
                                    ? 'bg-white dark:bg-stone-900 text-yellow-700 dark:text-yellow-400 shadow-sm' 
                                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
                            }`}
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>
                
                <div className="mt-auto p-4">
                    <Link href={route('home')} className="block text-center w-full bg-primary-fixed text-on-primary-fixed py-3 rounded-full font-bold text-sm shadow-sm active:scale-95 duration-150">
                        View Live Store
                    </Link>
                </div>
            </aside>
            
            {/* TopNavBar */}
            <header className="fixed top-0 left-64 right-0 z-40 bg-white/85 dark:bg-stone-900/85 backdrop-blur-md shadow-sm dark:shadow-none border-b border-stone-100 dark:border-stone-800 flex justify-between items-center px-6 py-3">
                <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-full max-w-md">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">search</span>
                        <input type="text" placeholder="Search analytics or orders..." className="w-full bg-stone-100 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-yellow-500/20" />
                    </div>
                </div>
                
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4">
                        <button className="text-stone-500 hover:text-yellow-600 transition-colors relative">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
                        </button>
                        <button className="text-stone-500 hover:text-yellow-600 transition-colors">
                            <span className="material-symbols-outlined">help</span>
                        </button>
                    </div>
                    <div className="h-8 w-px bg-stone-200"></div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-bold text-stone-900">{user?.name || 'Admin Profile'}</p>
                            <Link href={route('logout')} method="post" as="button" className="text-[10px] text-stone-500 font-bold uppercase tracking-widest hover:text-error transition-colors">
                                Logout
                            </Link>
                        </div>
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw5fmqiulb-z80TVmzKKQAaMdbYY2QSjFjcNm6hCwx9qo2HG3n-kokyCqiI-n2IUtQ_8eVTXMOQp3FVX7mhIP89gVwlJiWjr4rEDsZcbf39IFlTyqREr2biHHzFhm__Op60sk7scUcgyqziHgsD5qYAlw1a45_TUkV2wm5nnO6cBnGBfWBf4xnQ0EBSx_Q_58eEGuu8GPe1Q7PI94Kmt_kfBqDmmg845CjlNt2ueIQZY6zh3DudZs_ku09mI_pnWEJfH4AliW0Vak" 
                            alt="Admin Profile" 
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-yellow-500/20" 
                        />
                    </div>
                </div>
            </header>
            
            {/* Main Content Area */}
            <main className="ml-64 pt-20 p-8 min-h-screen">
                {children}
            </main>
        </div>
    );
}
