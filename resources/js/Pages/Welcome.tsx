import { Head, Link, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useEffect, useState, useRef } from 'react';

// ─── Translations ──────────────────────────────────────────────────────────
const TRANSLATIONS: Record<string, Record<string, string>> = {
    en: {
        tagline:      'Indian Inspired Dining',
        brand:        'Toddy & Co',
        welcome:      'Welcome',
        tableLabel:   'Table:',
        notAssigned:  'Not Assigned',
        startOrdering:'Start Ordering',
        browseMenu:   'Explore our modern Indian-inspired menu',
        scanQr:       'Scan the QR code at your table to begin',
        tableUnavail: 'This table is not available right now, please ask staff to assign an available table.',
        invalidTitle: 'Invalid Table',
        invalidMsg1:  "doesn't exist or has been removed.",
        invalidMsg2:  'Please scan a valid QR code at your table.',
        language:     'English (US)',
        accessibility:'Accessibility',
    },
    fr: {
        tagline:      'Cuisine Indienne Inspirée',
        brand:        'Toddy & Co',
        welcome:      'Bienvenue',
        tableLabel:   'Table :',
        notAssigned:  'Non attribuée',
        startOrdering:'Commencer à commander',
        browseMenu:   'Explorez notre menu indien moderne',
        scanQr:       'Scannez le QR code à votre table pour commencer',
        tableUnavail: 'Cette table n\'est pas disponible, veuillez demander au personnel.',
        invalidTitle: 'Table invalide',
        invalidMsg1:  "n'existe pas ou a été supprimée.",
        invalidMsg2:  'Veuillez scanner un QR code valide à votre table.',
        language:     'Français',
        accessibility:'Accessibilité',
    },
    es: {
        tagline:      'Cocina Inspirada en India',
        brand:        'Toddy & Co',
        welcome:      'Bienvenido',
        tableLabel:   'Mesa:',
        notAssigned:  'No asignada',
        startOrdering:'Empezar a pedir',
        browseMenu:   'Explore nuestro menú indio moderno',
        scanQr:       'Escanee el código QR en su mesa para comenzar',
        tableUnavail: 'Esta mesa no está disponible. Pida al personal que asigne una mesa disponible.',
        invalidTitle: 'Mesa inválida',
        invalidMsg1:  'no existe o ha sido eliminada.',
        invalidMsg2:  'Por favor escanee un código QR válido en su mesa.',
        language:     'Español',
        accessibility:'Accesibilidad',
    },
    hi: {
        tagline:      'भारतीय प्रेरित भोजन',
        brand:        'Toddy & Co',
        welcome:      'स्वागत है',
        tableLabel:   'टेबल:',
        notAssigned:  'निर्धारित नहीं',
        startOrdering:'ऑर्डर शुरू करें',
        browseMenu:   'हमारा आधुनिक भारतीय-प्रेरित मेनू देखें',
        scanQr:       'शुरू करने के लिए अपनी टेबल का QR कोड स्कैन करें',
        tableUnavail: 'यह टेबल अभी उपलब्ध नहीं है, कृपया स्टाफ से एक उपलब्ध टेबल आवंटित करने के लिए कहें।',
        invalidTitle: 'अमान्य टेबल',
        invalidMsg1:  'मौजूद नहीं है या हटा दी गई है।',
        invalidMsg2:  'कृपया अपनी टेबल पर एक वैध QR कोड स्कैन करें।',
        language:     'हिंदी',
        accessibility:'पहुँच',
    },
    ta: {
        tagline:      'இந்திய உணவு உத்வேகம்',
        brand:        'Toddy & Co',
        welcome:      'வரவேற்கிறோம்',
        tableLabel:   'மேசை:',
        notAssigned:  'ஒதுக்கப்படவில்லை',
        startOrdering:'ஆர்டர் தொடங்கு',
        browseMenu:   'எங்கள் நவீன இந்திய உணவு மெனுவை ஆராயுங்கள்',
        scanQr:       'தொடங்க உங்கள் மேசையில் QR குறியீட்டை ஸ்கேன் செய்யுங்கள்',
        tableUnavail: 'இந்த மேசை இப்போது கிடைக்கவில்லை, ஊழியர்களிடம் கேளுங்கள்.',
        invalidTitle: 'தவறான மேசை',
        invalidMsg1:  'இல்லை அல்லது அகற்றப்பட்டது.',
        invalidMsg2:  'உங்கள் மேசையில் சரியான QR குறியீட்டை ஸ்கேன் செய்யுங்கள்.',
        language:     'தமிழ்',
        accessibility:'அணுகல்',
    },
};

const LANG_META: Record<string, { flag: string; label: string }> = {
    en: { flag: '🇦🇺', label: 'English (US)' },
    fr: { flag: '🇫🇷', label: 'Français' },
    es: { flag: '🇪🇸', label: 'Español' },
    hi: { flag: '🇮🇳', label: 'हिंदी' },
    ta: { flag: '🇮🇳', label: 'தமிழ்' },
};

export default function Welcome() {
    const { table_number: tableNumberProp, table_status: statusProp, invalid_table: invalidTable } = usePage().props as any;
    const [tableNumber, setTableNumber] = useState<string | null>(null);
    const [tableStatus, setTableStatus] = useState('available');

    // ── Language ─────────────────────────────────────────────────────────
    const [lang, setLang] = useState('en');
    const [showLangMenu, setShowLangMenu] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);

    // ── Accessibility ─────────────────────────────────────────────────────
    const [showA11yMenu, setShowA11yMenu] = useState(false);
    const [highContrast, setHighContrast] = useState(false);
    const [largeText, setLargeText] = useState(false);
    const a11yRef = useRef<HTMLDivElement>(null);

    const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];

    // Load preferences from localStorage
    useEffect(() => {
        const savedLang = localStorage.getItem('toddy_lang') || 'en';
        setLang(savedLang);

        const savedHC = localStorage.getItem('toddy_high_contrast') === 'true';
        const savedLT = localStorage.getItem('toddy_large_text') === 'true';
        setHighContrast(savedHC);
        setLargeText(savedLT);
    }, []);

    // Apply accessibility classes to <html>
    useEffect(() => {
        const html = document.documentElement;
        if (highContrast) {
            html.classList.add('high-contrast');
        } else {
            html.classList.remove('high-contrast');
        }
        localStorage.setItem('toddy_high_contrast', String(highContrast));
    }, [highContrast]);

    useEffect(() => {
        // Apply large-text class on body so only text elements scale, not layout
        if (largeText) {
            document.body.classList.add('toddy-large-text');
        } else {
            document.body.classList.remove('toddy-large-text');
        }
        localStorage.setItem('toddy_large_text', String(largeText));
    }, [largeText]);

    // Close dropdowns on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(e.target as Node)) setShowLangMenu(false);
            if (a11yRef.current && !a11yRef.current.contains(e.target as Node)) setShowA11yMenu(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Table session logic
    useEffect(() => {
        if (tableNumberProp) {
            setTableNumber(tableNumberProp);
            localStorage.setItem('table_number', tableNumberProp);
        } else {
            setTableNumber(null);
            if (invalidTable) {
                localStorage.removeItem('table_number');
            }
        }
        if (statusProp) {
            setTableStatus(statusProp);
        }
    }, [tableNumberProp, statusProp, invalidTable]);

    const changeLang = (code: string) => {
        setLang(code);
        localStorage.setItem('toddy_lang', code);
        setShowLangMenu(false);
    };

    const menuLink = tableNumber ? route('menu.index', tableNumber) : '#';

    return (
        <>
            <Head title="Welcome | Toddy & Co" />

            {/* High-contrast + large-text style injection */}
            {highContrast && (
                <style>{`
                    .high-contrast { filter: contrast(1.6) brightness(1.05); }
                `}</style>
            )}
            {largeText && (
                <style>{`
                    /* Target only specific legible content — skip UI controls, switches, and footers */
                    body.toddy-large-text h1 { font-size: clamp(3rem, 12vw, 6.5rem) !important; line-height: 1.1 !important; }
                    body.toddy-large-text h2 { font-size: clamp(1.6rem, 5vw, 3rem) !important; }
                    body.toddy-large-text .tagline { font-size: 1rem !important; }
                    body.toddy-large-text .welcome-p {
                         font-size: clamp(1rem, 2.5vw, 1.25rem) !important;
                         line-height: 1.6 !important;
                    }
                    
                    /* Force UI elements and switches to remain standard */
                    body.toddy-large-text .switch-label, 
                    body.toddy-large-text .a11y-dropdown, 
                    body.toddy-large-text [role="switch"],
                    body.toddy-large-text [role="switch"] span {
                        font-size: 0.875rem !important;
                        line-height: normal !important;
                    }

                    body.toddy-large-text .inline-flex {
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 0.5rem;
                        height: auto !important;
                        padding-top: 0.5rem !important;
                        padding-bottom: 0.5rem !important;
                    }
                    /* Ensure controls don't scale too much */
                    body.toddy-large-text .switch-label button { transform: scale(0.9); transform-origin: right center; }
                    body.toddy-large-text .a11y-dropdown * { font-size: 0.875rem !important; line-height: 1.25rem !important; }
                    body.toddy-large-text .a11y-dropdown .material-symbols-outlined { font-size: 1rem !important; }
                `}</style>
            )}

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
                            <span className="text-primary-fixed uppercase tracking-[0.3em] text-xs font-bold tagline">{t.tagline}</span>
                            <h2 className="text-4xl md:text-5xl font-black text-surface-container-lowest tracking-tighter" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                {t.brand}
                            </h2>
                        </div>
                    </div>

                    <div className="space-y-6 mb-16">
                        <h1 className="text-6xl md:text-8xl font-extrabold text-surface-container-lowest tracking-tight leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            {t.welcome}
                        </h1>
                        <div className="inline-flex items-center gap-3 bg-surface-container-lowest/10 backdrop-blur-xl px-6 py-3 rounded-full border border-surface-container-lowest/20">
                            <span className="material-symbols-outlined text-primary-fixed">restaurant</span>
                            <span className="text-surface-container-lowest font-headline font-semibold tracking-wide" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                {t.tableLabel} {tableNumber || t.notAssigned}
                            </span>
                            {tableNumber && (
                                <span className={`ml-3 px-2 py-1 rounded-full text-xs font-bold ${tableStatus === 'available' ? 'bg-emerald-100 text-emerald-700' : tableStatus === 'occupied' ? 'bg-amber-100 text-amber-700' : 'bg-error-container/20 text-error'}`}>
                                    {tableStatus.charAt(0).toUpperCase() + tableStatus.slice(1)}
                                </span>
                            )}
                        </div>
                    </div>

                    {invalidTable && (
                        <div className="w-full p-4 bg-error-container text-on-error-container rounded-lg border border-error">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                <span className="material-symbols-outlined text-2xl">error</span>
                                <h3 className="text-lg font-bold">{t.invalidTitle}</h3>
                            </div>
                            <p className="text-sm font-medium">
                                Table "{invalidTable}" {t.invalidMsg1}
                            </p>
                            <p className="text-sm opacity-80 mt-1">{t.invalidMsg2}</p>
                        </div>
                    )}

                    <div className="w-full space-y-4">
                        {tableNumber && (
                            <Link href={menuLink} className={`w-full group relative overflow-hidden py-5 px-8 rounded-full font-headline font-extrabold text-lg transition-all active:scale-95 shadow-2xl shadow-primary/20 flex items-center justify-center gap-2 ${tableStatus !== 'available' ? 'bg-surface-container text-on-surface-variant pointer-events-none opacity-50' : 'bg-primary-fixed text-on-primary-fixed'}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                                <div className="absolute inset-0 bg-gradient-to-br from-[#ffd709] to-[#6c5a00] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {t.startOrdering}
                                    <span className="material-symbols-outlined text-xl">arrow_forward</span>
                                </span>
                            </Link>
                        )}
                        {tableNumber && tableStatus !== 'available' ? (
                            <p className="text-error text-sm font-medium welcome-p">{t.tableUnavail}</p>
                        ) : tableNumber ? (
                            <p className="text-surface-container-lowest/60 text-sm font-medium welcome-p">{t.browseMenu}</p>
                        ) : (
                            <p className="text-surface-container-lowest/60 text-sm font-medium welcome-p">{t.scanQr}</p>
                        )}
                    </div>
                </div>

                {/* ── Footer ─────────────────────────────────────────────────── */}
                <footer className="absolute bottom-0 left-0 w-full z-10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-8">

                        {/* Language picker */}
                        <div ref={langRef} className="relative">
                            <button
                                onClick={() => { setShowLangMenu(v => !v); setShowA11yMenu(false); }}
                                className="flex items-center gap-2 text-surface-container-lowest/70 hover:text-surface-container-lowest transition-colors text-xs font-semibold uppercase tracking-widest"
                            >
                                <span className="material-symbols-outlined text-base">language</span>
                                {LANG_META[lang]?.label || t.language}
                            </button>
                            {showLangMenu && (
                                <div className="absolute bottom-9 left-0 bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/20 rounded-2xl shadow-2xl py-2 min-w-[170px] z-50">
                                    {Object.entries(LANG_META).map(([code, meta]) => (
                                        <button
                                            key={code}
                                            onClick={() => changeLang(code)}
                                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold hover:bg-primary/10 transition-colors text-left ${lang === code ? 'text-primary' : 'text-on-surface'}`}
                                        >
                                            <span className="text-base">{meta.flag}</span>
                                            {meta.label}
                                            {lang === code && <span className="material-symbols-outlined text-sm ml-auto text-primary">check</span>}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Accessibility picker */}
                        <div ref={a11yRef} className="relative">
                            <button
                                onClick={() => { setShowA11yMenu(v => !v); setShowLangMenu(false); }}
                                className="flex items-center gap-2 text-surface-container-lowest/70 hover:text-surface-container-lowest transition-colors text-xs font-semibold uppercase tracking-widest"
                            >
                                <span className="material-symbols-outlined text-base">accessibility_new</span>
                                {t.accessibility}
                            </button>
                            {showA11yMenu && (
                                <div className="absolute bottom-11 left-0 md:left-auto md:right-0 bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/20 rounded-2xl shadow-2xl p-4 min-w-[240px] z-50 space-y-4 a11y-dropdown">
                                    {/* High contrast */}
                                    <label className="flex items-center justify-between gap-3 cursor-pointer group switch-label w-full overflow-hidden">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-on-surface a11y-label-text truncate mr-2">
                                            <span className="material-symbols-outlined text-base text-on-surface-variant group-hover:text-primary transition-colors flex-shrink-0">contrast</span>
                                            <span className="truncate">High Contrast</span>
                                        </div>
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={highContrast}
                                            onClick={() => setHighContrast(v => !v)}
                                            className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${highContrast ? 'bg-primary' : 'bg-surface-container-high'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${highContrast ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </label>

                                    {/* Large text */}
                                    <label className="flex items-center justify-between gap-3 cursor-pointer group switch-label w-full overflow-hidden">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-on-surface a11y-label-text truncate mr-2">
                                            <span className="material-symbols-outlined text-base text-on-surface-variant group-hover:text-primary transition-colors flex-shrink-0">text_increase</span>
                                            <span className="truncate">Large Text</span>
                                        </div>
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={largeText}
                                            onClick={() => setLargeText(v => !v)}
                                            className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${largeText ? 'bg-primary' : 'bg-surface-container-high'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${largeText ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                    </label>
                                </div>
                            )}
                        </div>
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

                {/* Top-right games icon (links to CrazyGames) */}
                <div className="absolute top-8 right-8 z-10">
                    <a
                        href="https://www.crazygames.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Play on CrazyGames"
                        className="w-12 h-12 rounded-full border border-surface-container-lowest/20 flex items-center justify-center backdrop-blur-md hover:bg-surface-container-lowest/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-surface-container-lowest">sports_esports</span>
                    </a>
                </div>

                <div className="fixed top-1/2 -left-24 w-64 h-64 bg-primary-fixed/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="fixed bottom-1/2 -right-24 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
            </main>
        </>
    );
}
