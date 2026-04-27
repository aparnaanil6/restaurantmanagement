import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Settings() {
    const { global_settings } = usePage().props as any;

    const { data, setData, post, processing, isDirty, reset, errors } = useForm({
        restaurant_name: global_settings?.restaurant_name || '',
        contact_email: global_settings?.contact_email || '',
        phone_number: global_settings?.phone_number || '',
        website: global_settings?.website || '',
        address: global_settings?.address || '',
        base_currency: global_settings?.base_currency || 'AUD',
        tax_percentage: global_settings?.tax_percentage || '5',
        service_fee_percentage: global_settings?.service_fee_percentage || '10',
        timezone: global_settings?.timezone || 'Australia/Perth',
        operating_hours: global_settings?.operating_hours || []
    });

    const [scheduleError, setScheduleError] = React.useState('');

    const AVAILABLE_DAYS = [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
        'Mon - Fri', 'Weekends', 'Public Holidays'
    ];

    const parseTimeTuple = (hours: string) => {
        if (!hours || hours === 'Closed') return { openTime: '09:00', openAmPm: 'AM', closeTime: '05:00', closeAmPm: 'PM' };

        const splitDash = hours.split('-');
        let openStr = (splitDash[0] || '09:00 AM').trim();
        let closeStr = (splitDash[1] || '05:00 PM').trim();

        let openAmPm = openStr.toLowerCase().includes('pm') ? 'PM' : 'AM';
        let closeAmPm = closeStr.toLowerCase().includes('am') ? 'AM' : 'PM';

        let openTime = openStr.replace(/am|pm|AM|PM/g, '').trim() || '09:00';
        let closeTime = closeStr.replace(/am|pm|AM|PM/g, '').trim() || '05:00';

        return { openTime, openAmPm, closeTime, closeAmPm };
    };

    const buildTimeTuple = (ot: string, oap: string, ct: string, cap: string) => {
        return `${ot} ${oap} - ${ct} ${cap}`;
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            preserveScroll: true
        });
    };

    const updateOperatingHour = (index: number, field: string, value: string) => {
        setScheduleError('');
        const newHours = [...data.operating_hours];

        newHours[index] = { ...newHours[index], [field]: value };
        setData('operating_hours', newHours);
    };

    const toggleOperatingStatus = (index: number) => {
        setScheduleError('');
        const newHours = [...data.operating_hours];
        newHours[index].status = newHours[index].status === 'open' ? 'closed' : 'open';
        if (newHours[index].status === 'closed') {
            newHours[index].hours = 'Closed';
        } else if (newHours[index].hours === 'Closed') {
            newHours[index].hours = '09:00 - 17:00';
        }
        setData('operating_hours', newHours);
    };

    const addOperatingHour = () => {
        setScheduleError('');
        const availableDay = AVAILABLE_DAYS[0] || 'Monday';

        setData('operating_hours', [
            ...data.operating_hours,
            { days: availableDay, hours: '09:00 AM - 05:00 PM', status: 'open' }
        ]);
    };

    const removeOperatingHour = (index: number) => {
        setScheduleError('');
        const newHours = [...data.operating_hours];
        newHours.splice(index, 1);
        setData('operating_hours', newHours);
    };

    return (
        <>
            <Head title="Settings | Toddy & Co Admin" />

            {/* Content Canvas */}
            <form onSubmit={submit} className="pb-12 max-w-5xl mx-auto space-y-12">

                {/* General Settings Section */}
                <section>
                    <div className="mb-4">
                        <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>General Information</h3>
                        <p className="text-on-surface-variant text-sm">Update your restaurant's identity and contact details.</p>
                    </div>
                    <div className="bg-surface-container-lowest rounded-2xl p-6 space-y-6 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Restaurant Name</label>
                                <input type="text" value={data.restaurant_name} onChange={e => setData('restaurant_name', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all text-xs font-medium" required />
                                {errors.restaurant_name && <p className="text-xs text-error">{errors.restaurant_name}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Contact Email</label>
                                <input type="email" value={data.contact_email} onChange={e => setData('contact_email', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all text-xs font-medium" required />
                                {errors.contact_email && <p className="text-xs text-error">{errors.contact_email}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Phone Number</label>
                                <input type="tel" value={data.phone_number} onChange={e => setData('phone_number', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all text-xs font-medium" />
                                {errors.phone_number && <p className="text-xs text-error">{errors.phone_number}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Website</label>
                                <input type="url" placeholder="https://..." value={data.website} onChange={e => setData('website', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all text-xs font-medium" />
                                {errors.website && <p className="text-xs text-error">{errors.website}</p>}
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Restaurant Address</label>
                                <input type="text" value={data.address} onChange={e => setData('address', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container transition-all text-xs font-medium" required />
                                {errors.address && <p className="text-xs text-error">{errors.address}</p>}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Financials & Localization */}
                <section>
                    <div className="mb-3">
                        <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Financials &amp; Localization</h3>
                        <p className="text-on-surface-variant text-sm">Manage currency, taxes, and regional settings.</p>
                    </div>
                    <div className="bg-surface-container-lowest rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Base Currency</label>
                            <select value={data.base_currency} onChange={e => setData('base_currency', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container appearance-none text-xs font-medium">
                                <option value="AUD">AUD - Australian Dollar ($)</option>
                                <option value="USD">USD - US Dollar ($)</option>
                                <option value="EUR">EUR - Euro (€)</option>
                                <option value="GBP">GBP - British Pound (£)</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Timezone</label>
                            <select value={data.timezone} onChange={e => setData('timezone', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container appearance-none text-xs font-medium">
                                <option value="Australia/Perth">Australia/Perth (AWST)</option>
                                <option value="Australia/Sydney">Australia/Sydney (AEST)</option>
                                <option value="GMT+0">GMT+0 (London, Lisbon)</option>
                                <option value="GMT-5">GMT-5 (New York, Toronto)</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tax Percentage (%)</label>
                            <div className="relative">
                                <input type="number" step="0.01" value={data.tax_percentage} onChange={e => setData('tax_percentage', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container text-xs font-medium" required />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">%</span>
                            </div>
                            {errors.tax_percentage && <p className="text-xs text-error">{errors.tax_percentage}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Service Fee (%)</label>
                            <div className="relative">
                                <input type="number" step="0.01" value={data.service_fee_percentage} onChange={e => setData('service_fee_percentage', e.target.value)} className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 ring-primary-container text-xs font-medium" required />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">%</span>
                            </div>
                            {errors.service_fee_percentage && <p className="text-xs text-error">{errors.service_fee_percentage}</p>}
                        </div>
                    </div>
                </section>

                {/* Operating Hours */}
                <section>
                    <div className="mb-4">
                        <h3 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Operating Hours</h3>
                        <p className="text-on-surface-variant text-sm">Set your weekly schedule and holiday closures. Click on text to edit.</p>
                    </div>
                    <div className="bg-surface-container-low rounded-2xl p-2 shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                            {data.operating_hours.map((item: any, index: number) => (
                                <div key={index} className="bg-surface-container-lowest p-5 rounded-2xl flex flex-col gap-3 relative group transition-all hover:shadow-md">
                                    <button type="button" onClick={() => removeOperatingHour(index)} className="absolute top-2 right-2 text-error opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="material-symbols-outlined text-sm">close</span>
                                    </button>
                                    <div className="flex justify-between items-center pr-4">
                                        <select
                                            value={item.days}
                                            onChange={(e) => updateOperatingHour(index, 'days', e.target.value)}
                                            className="font-bold bg-surface-container-low border-none py-1.5 pl-3 pr-8 rounded-lg outline-none cursor-pointer focus:ring-2 focus:ring-primary text-on-surface text-xs flex-1 mr-4 shadow-sm"
                                        >
                                            {AVAILABLE_DAYS.map(day => (
                                                <option key={day} value={day}>{day}</option>
                                            ))}
                                        </select>
                                        <button type="button" onClick={() => toggleOperatingStatus(index)} title="Toggle Status" className={`w-3 h-3 rounded-full flex-shrink-0 cursor-pointer transition-colors ${item.status === 'open' ? 'bg-tertiary shadow-[0_0_8px_rgba(var(--tertiary),0.6)]' : 'bg-error'}`}></button>
                                    </div>
                                    <div className="flex flex-col gap-3 mt-2 transition-colors">
                                        {item.status === 'open' ? (() => {
                                            const { openTime, openAmPm, closeTime, closeAmPm } = parseTimeTuple(item.hours);
                                            return (
                                                <>
                                                    <div className="flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-base text-on-surface-variant">schedule</span>
                                                        <div className="flex items-center shadow-sm rounded-lg">
                                                            <input
                                                                type="text"
                                                                value={openTime}
                                                                onChange={(e) => updateOperatingHour(index, 'hours', buildTimeTuple(e.target.value, openAmPm, closeTime, closeAmPm))}
                                                                className="w-16 bg-surface-container-low border-none rounded-l-lg py-1.5 px-2 text-xs font-bold focus:ring-2 focus:ring-primary text-center"
                                                                placeholder="09:00"
                                                            />
                                                            <select
                                                                value={openAmPm}
                                                                onChange={(e) => updateOperatingHour(index, 'hours', buildTimeTuple(openTime, e.target.value, closeTime, closeAmPm))}
                                                                className="bg-surface-container-low border-none border-l border-outline-variant/20 rounded-r-lg py-1.5 pl-1.5 pr-6 text-xs font-bold focus:ring-2 focus:ring-primary cursor-pointer"
                                                            >
                                                                <option value="AM">AM</option>
                                                                <option value="PM">PM</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2 pl-6">
                                                        {/* <span className="text-on-surface-variant/50 font-bold text-xs uppercase tracking-wider"></span> */}
                                                        <div className="flex items-center shadow-sm rounded-lg">
                                                            <input
                                                                type="text"
                                                                value={closeTime}
                                                                onChange={(e) => updateOperatingHour(index, 'hours', buildTimeTuple(openTime, openAmPm, e.target.value, closeAmPm))}
                                                                className="w-16 bg-surface-container-low border-none rounded-l-lg py-1.5 px-2 text-xs font-bold focus:ring-2 focus:ring-primary text-center"
                                                                placeholder="05:00"
                                                            />
                                                            <select
                                                                value={closeAmPm}
                                                                onChange={(e) => updateOperatingHour(index, 'hours', buildTimeTuple(openTime, openAmPm, closeTime, e.target.value))}
                                                                className="bg-surface-container-low border-none border-l border-outline-variant/20 rounded-r-lg py-1.5 pl-1.5 pr-6 text-xs font-bold focus:ring-2 focus:ring-primary cursor-pointer"
                                                            >
                                                                <option value="AM">AM</option>
                                                                <option value="PM">PM</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </>
                                            )
                                        })() : (
                                            <div className="flex items-center gap-2">
                                                <span className="material-symbols-outlined text-base text-on-surface-variant">block</span>
                                                <span className="text-sm font-bold opacity-75 text-on-surface-variant">Closed</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            <button type="button" onClick={addOperatingHour} className="bg-surface p-6 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 hover:border-primary transition-colors cursor-pointer group min-h-[120px]">
                                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">add_circle</span>
                                <span className="text-xs font-bold mt-2 uppercase text-on-surface-variant group-hover:text-primary transition-colors">Add Schedule</span>
                            </button>
                        </div>
                        {scheduleError && <p className="text-error text-sm font-bold mt-4 mx-2 px-4 py-2 bg-error/10 border border-error/20 rounded-lg inline-block">{scheduleError}</p>}
                    </div>
                </section>

                {/* Bottom Sticky Action Bar */}
                <div className="flex items-center justify-end py-10 sticky bottom-0 bg-surface/90 backdrop-blur-md z-10 -mx-4 px-4 sm:mx-0 sm:px-0">
                    <div className="flex gap-4">
                        <button type="button" onClick={() => reset()} disabled={!isDirty || processing} className="px-8 py-3 bg-surface-container-high rounded-full text-on-surface font-bold hover:bg-surface-container-highest transition-colors disabled:opacity-50">Discard</button>
                        <button type="submit" disabled={!isDirty || processing} className="px-10 py-3 bg-gradient-to-tl from-[#6c5a00] to-[#ffd709] rounded-full text-[#453900] font-bold shadow-[0_10px_30px_-10px_rgba(108,90,0,0.3)] hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100">
                            {processing ? 'Saving...' : 'Save All Changes'}
                        </button>
                    </div>
                </div>

                {/* Footer Tonal Hint */}
                <footer className="mt-auto pt-8 border-t border-surface-container text-center">
                    <p className="text-xs text-on-surface-variant font-medium opacity-60">© 2026 {data.restaurant_name}. All Rights Reserved.</p>
                </footer>
            </form>
        </>
    );
}

Settings.layout = (page: any) => <AdminLayout>{page}</AdminLayout>;
