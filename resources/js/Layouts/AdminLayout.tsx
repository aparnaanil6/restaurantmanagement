import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { url } = usePage();
    const pageProps = usePage().props as any;
    const user = pageProps.auth?.user;
    const assistanceRequests = pageProps.assistance_requests || [];
    const [notifications, setNotifications] = React.useState({ assistance: assistanceRequests, orders: [] });
    const [lastSeenAssistanceIds, setLastSeenAssistanceIds] = React.useState<number[]>(assistanceRequests.map((r: any) => r.id));
    const [isLogoutModalOpen, setIsLogoutModalOpen] = React.useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = React.useState(false);
    const [isAssistanceModalOpen, setIsAssistanceModalOpen] = React.useState(false);
    const [selectedAssistanceRequest, setSelectedAssistanceRequest] = React.useState<any>(null);
    const [isAssistanceProcessing, setIsAssistanceProcessing] = React.useState(false);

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

    const fetchNotifications = async () => {
        try {
            const response = await fetch(route('admin.notifications'));
            if (!response.ok) {
                return;
            }
            const data = await response.json();
            
            // Auto-trigger popup for new assistance requests
            const currentIds = data.assistance.map((r: any) => r.id);
            const newRequests = data.assistance.filter((r: any) => !lastSeenAssistanceIds.includes(r.id));
            
            if (newRequests.length > 0 && !isAssistanceModalOpen) {
                // Show the most recent new request
                setSelectedAssistanceRequest(newRequests[0]);
                setIsAssistanceModalOpen(true);
            }
            
            setNotifications(data);
            setLastSeenAssistanceIds(currentIds);
        } catch {
            // ignore
        }
    };

    // Poll for new notifications every 5 seconds for faster assistance response
    React.useEffect(() => {
        const interval = setInterval(fetchNotifications, 5000);
        return () => clearInterval(interval);
    }, [lastSeenAssistanceIds, isAssistanceModalOpen]); // Dependencies ensure updated state is used

    const totalNotifications = notifications.assistance.length + notifications.orders.length;

    const handleSendStaff = () => {
        if (!selectedAssistanceRequest) {
            return;
        }

        setIsAssistanceProcessing(true);
        const requestId = selectedAssistanceRequest.id;

        router.patch(`/dashboard/tables/${selectedAssistanceRequest.id}/assistance`, {}, {
            preserveState: false,
            preserveScroll: true,
            onSuccess: () => {
                setIsAssistanceProcessing(false);
                setIsAssistanceModalOpen(false);
                setSelectedAssistanceRequest(null);
                // Remove the request from local state immediately
                setNotifications(prev => ({
                    ...prev,
                    assistance: prev.assistance.filter((r: any) => r.id !== requestId)
                }));
            },
            onError: () => {
                setIsAssistanceProcessing(false);
            },
        });
    };

    return (
        <div className="bg-surface text-on-surface font-body min-h-screen">
            {/* SideNavBar */}
            <aside className="fixed left-0 top-0 h-full flex flex-col p-3 gap-1 w-56 border-r border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 z-50">
                <div className="mb-6 px-3">
                    <h1 className="text-base font-extrabold text-stone-900 dark:text-stone-50 tracking-tighter" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Toddy & Co</h1>
                    <p className="text-[10px] text-stone-500 font-medium uppercase tracking-widest">Staff Portal</p>
                </div>

                <nav className="flex flex-col gap-1">
                    {navItems.map(item => (
                        <Link
                            key={item.name}
                            href={item.href}
                            prefetch
                            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all hover:translate-x-1 duration-200 font-headline text-[13px] font-semibold ${item.active
                                ? 'bg-white dark:bg-stone-900 text-yellow-700 dark:text-yellow-400 shadow-sm'
                                : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/50 dark:hover:bg-stone-800/50'
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg">{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto p-4">
                    <Link href={route('home')} className="block text-center w-full bg-primary-fixed text-on-primary-fixed py-2.5 rounded-full font-bold text-xs shadow-sm active:scale-95 duration-150">
                        View Home Page
                    </Link>
                </div>
            </aside>

            {/* TopNavBar */}
            <header className="fixed top-0 left-56 right-0 z-40 bg-white/85 dark:bg-stone-900/85 backdrop-blur-md shadow-sm dark:shadow-none border-b border-stone-100 dark:border-stone-800 flex justify-end items-center px-6 py-2.5">
                <div className="flex items-center gap-6 relative">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                setIsNotificationOpen(!isNotificationOpen);
                            }}
                            className="text-stone-500 hover:text-yellow-600 transition-colors relative"
                        >
                            <span className="material-symbols-outlined flex items-center leading-none">
                                notifications
                            </span>
                            {totalNotifications > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-[1.2rem] h-5 rounded-full bg-error text-[10px] text-white font-bold flex items-center justify-center px-1.5 border border-white dark:border-stone-900">
                                    {totalNotifications}
                                </span>
                            )}
                        </button>

                        {isNotificationOpen && (
                            <div className="absolute top-12 right-12 w-80 bg-white dark:bg-stone-900 rounded-xl shadow-lg border border-stone-100 dark:border-stone-800 p-4 z-50">
                                <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">Notifications</h4>
                                {totalNotifications > 0 ? (
                                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                                        {/* Assistance Requests */}
                                        {notifications.assistance.map(request => (
                                            <button
                                                key={`assistance-${request.id}`}
                                                onClick={() => {
                                                    setSelectedAssistanceRequest(request);
                                                    setIsAssistanceModalOpen(true);
                                                    setIsNotificationOpen(false);
                                                }}
                                                className="w-full text-left rounded-2xl border border-stone-200 dark:border-stone-800 p-3 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors group"
                                            >
                                                <div className="flex gap-2 items-center mb-1">
                                                    <span className="material-symbols-outlined text-sm text-yellow-600">support_agent</span>
                                                    <div className="font-bold text-stone-800 dark:text-stone-100 text-sm">Assistance Needed</div>
                                                </div>
                                                <div className="text-stone-600 dark:text-stone-400 text-xs pl-6">Table {request.table_number} is requesting help</div>
                                                <div className="text-stone-400 text-[10px] pl-6 mt-1 uppercase font-bold">{new Date(request.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                            </button>
                                        ))}

                                        {/* Orders */}
                                        {notifications.orders.map(order => (
                                            <Link
                                                key={`order-${order.id}`}
                                                href={route('admin.orders')} // Redirect to orders page
                                                onClick={() => setIsNotificationOpen(false)}
                                                className="block w-full text-left rounded-2xl border border-stone-200 dark:border-stone-800 p-3 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors group"
                                            >
                                                <div className="flex gap-2 items-center mb-1">
                                                    <span className="material-symbols-outlined text-sm text-primary">receipt_long</span>
                                                    <div className="font-bold text-stone-800 dark:text-stone-100 text-sm">New Order #{order.id}</div>
                                                    <span className="ml-auto text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-md font-black uppercase">New</span>
                                                </div>
                                                <div className="text-stone-600 dark:text-stone-400 text-xs pl-6">New order received from Table {order.table_number}</div>
                                                <div className="text-stone-400 text-[10px] pl-6 mt-1 uppercase font-bold">{new Date(order.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-8 text-center">
                                        <span className="material-symbols-outlined text-stone-300 dark:text-stone-700 text-4xl mb-2">notifications_off</span>
                                        <p className="text-stone-500 text-sm">No new notifications</p>
                                    </div>
                                )}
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
            <main className="ml-56 pt-16 p-6 min-h-screen">
                {children}
            </main>

            {isAssistanceModalOpen && selectedAssistanceRequest && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-stone-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                                <span className="material-symbols-outlined text-3xl">support_agent</span>
                            </div>
                            <h3 className="text-2xl font-extrabold text-stone-900 dark:text-stone-100 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Send Staff Assistance</h3>
                            <p className="text-stone-500 dark:text-stone-400 mb-8">Send staff to table {selectedAssistanceRequest.table_number}. Confirming will notify the floor team.</p>

                            <div className="flex gap-4 w-full">
                                <button
                                    onClick={() => setIsAssistanceModalOpen(false)}
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSendStaff}
                                    disabled={isAssistanceProcessing}
                                    className="flex-1 py-3 px-4 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isAssistanceProcessing ? 'Sending...' : 'Send Staff'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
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
