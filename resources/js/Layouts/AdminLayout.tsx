import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { url } = usePage();
    const user = (usePage().props as any).auth?.user;
    const [isLogoutModalOpen, setIsLogoutModalOpen] = React.useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = React.useState(false);

    const navItems = [
        { name: 'Dashboard', icon: 'dashboard', href: route('admin.dashboard'), active: url.startsWith('/admin/dashboard') },
        { name: 'Orders', icon: 'shopping_cart', href: route('admin.orders'), active: url.startsWith('/admin/orders') },
        { name: 'Menu', icon: 'restaurant_menu', href: route('admin.menu'), active: url.startsWith('/admin/menu') },
        { name: 'Tables', icon: 'table_restaurant', href: route('admin.tables'), active: url.startsWith('/admin/tables') },
        { name: 'Settings', icon: 'settings', href: route('admin.settings'), active: url.startsWith('/admin/settings') },
    ];

    const getAvatarTheme = (role) => {
        if (role === 'kitchen') return { bg: 'ffe4e6', color: 'e11d48' }; // Rose theme for kitchen
        return { bg: 'ffd709', color: '453900' }; // Brand yellow for Admin
    };
    const avatarTheme = getAvatarTheme(user?.role);
    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Admin')}&background=${avatarTheme.bg}&color=${avatarTheme.color}&bold=true`;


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
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:translate-x-1 duration-200 font-headline text-sm font-semibold ${item.active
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
            <header className="fixed top-0 left-64 right-0 z-40 bg-white/85 dark:bg-stone-900/85 backdrop-blur-md shadow-sm dark:shadow-none border-b border-stone-100 dark:border-stone-800 flex justify-end items-center px-6 py-3">
                <div className="flex items-center gap-6 relative">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsNotificationOpen(!isNotificationOpen)} className="text-stone-500 hover:text-yellow-600 transition-colors relative">
                            <span className="material-symbols-outlined flex items-center leading-none">
                                notifications
                            </span>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
                        </button>

                        {isNotificationOpen && (
                            <div className="absolute top-12 right-12 w-72 bg-white dark:bg-stone-900 rounded-xl shadow-lg border border-stone-100 dark:border-stone-800 p-4 z-50">
                                <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">Notifications</h4>
                                <div className="space-y-3">
                                    <div className="text-xs flex gap-2">
                                        <span className="material-symbols-outlined text-sm text-yellow-600">info</span>
                                        <div>
                                            <p className="font-semibold text-stone-800 dark:text-stone-200">System updated</p>
                                            <p className="text-stone-500">Just now</p>
                                        </div>
                                    </div>
                                    <div className="text-xs flex gap-2">
                                        <span className="material-symbols-outlined text-sm text-yellow-600">receipt_long</span>
                                        <div>
                                            <p className="font-semibold text-stone-800 dark:text-stone-200">3 new orders received</p>
                                            <p className="text-stone-500">10 mins ago</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Link href={route('admin.help')} className="text-stone-500 hover:text-yellow-600 transition-colors flex items-center">
                            <span className="material-symbols-outlined flex items-center leading-none">
                                help
                            </span>
                        </Link>
                    </div>
                    <div className="h-8 w-px bg-stone-200"></div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-bold text-stone-900">{user?.name || 'Admin Profile'}</p>
                            <button onClick={() => setIsLogoutModalOpen(true)} className="text-[10px] text-stone-500 font-bold uppercase tracking-widest hover:text-error transition-colors">
                                Logout
                            </button>
                        </div>
                        <img
                            src={avatarUrl}
                            alt={user?.name || 'Admin'}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-yellow-500/20"
                        />
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="ml-64 pt-20 p-8 min-h-screen">
                {children}
            </main>

            {/* Logout Confirmation Modal Component (Inline for Layout) */}
            {isLogoutModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-error"></div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-3xl">logout</span>
                            </div>
                            <h3 className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Confirm Logout</h3>
                            <p className="text-stone-500 dark:text-stone-400 mb-8">Are you sure you want to end your session? You will need to sign back in to access the dashboard.</p>

                            <div className="flex gap-4 w-full">
                                <button
                                    onClick={() => setIsLogoutModalOpen(false)}
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-error text-white hover:bg-error/90 transition-colors shadow-lg shadow-error/20"
                                >
                                    Yes, Logout
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
