import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-surface pt-6 sm:justify-center sm:pt-0 font-body text-on-surface">
            <div className="text-center mb-8 mt-10 sm:mt-0">
                <Link href="/">
                    <div className="w-24 h-24 bg-primary-container rounded-3xl mx-auto flex items-center justify-center shadow-lg rotate-3 hover:rotate-0 transition-transform mb-4">
                        <span className="material-symbols-outlined text-5xl text-on-primary-fixed">restaurant</span>
                    </div>
                </Link>
                <h1 className="text-3xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Grand Bistro</h1>
                <p className="text-sm font-medium text-on-surface-variant uppercase tracking-widest mt-1">Staff Access</p>
            </div>

            <div className="mt-2 w-full overflow-hidden bg-surface-container-lowest px-8 py-8 shadow-sm ring-1 ring-surface-container sm:max-w-md sm:rounded-[2rem] border-t-4 border-primary">
                {children}
            </div>
        </div>
    );
}
