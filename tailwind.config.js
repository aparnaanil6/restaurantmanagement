import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx,ts,tsx}',
    ],

    theme: {
        extend: {
            colors: {
                "on-primary-fixed": "#453900",
                "surface-container": "#eae7e7",
                "on-surface": "#2f2e2e",
                "outline-variant": "#afacac",
                "surface-bright": "#f9f6f5",
                "tertiary-dim": "#485500",
                "primary-fixed": "#ffd709",
                "surface-container-low": "#f3f0ef",
                "on-primary-container": "#5b4b00",
                "on-tertiary-container": "#516000",
                "error-dim": "#b92902",
                "tertiary-container": "#e3fd74",
                "surface-variant": "#dfdcdc",
                "on-error-container": "#520c00",
                "secondary-fixed-dim": "#e3d845",
                "outline": "#787676",
                "on-tertiary-fixed-variant": "#5b6b00",
                "surface": "#f9f6f5",
                "inverse-primary": "#ffd709",
                "tertiary-fixed-dim": "#d5ee68",
                "background": "#f9f6f5",
                "on-surface-variant": "#5c5b5b",
                "on-tertiary-fixed": "#414d00",
                "tertiary": "#536200",
                "inverse-on-surface": "#9e9c9c",
                "inverse-surface": "#0e0e0e",
                "primary-container": "#ffd709",
                "secondary-fixed": "#f2e752",
                "on-secondary-container": "#595300",
                "surface-container-lowest": "#ffffff",
                "primary-fixed-dim": "#efc900",
                "surface-container-highest": "#dfdcdc",
                "primary": "#6c5a00",
                "on-tertiary": "#e5ff76",
                "on-secondary": "#fff691",
                "surface-tint": "#6c5a00",
                "tertiary-fixed": "#e3fd74",
                "primary-dim": "#5e4e00",
                "on-primary-fixed-variant": "#665500",
                "on-secondary-fixed-variant": "#635d00",
                "secondary-dim": "#565100",
                "surface-dim": "#d6d4d3",
                "on-primary": "#fff2cd",
                "on-error": "#ffefec",
                "error-container": "#f95630",
                "on-background": "#2f2e2e",
                "surface-container-high": "#e5e2e1",
                "secondary": "#635d00",
                "error": "#b02500",
                "on-secondary-fixed": "#454100",
                "secondary-container": "#f2e752"
            },
            fontFamily: {
                "sans": ["Plus Jakarta Sans", "Inter", ...defaultTheme.fontFamily.sans],
                "headline": ["Plus Jakarta Sans"],
                "body": ["Inter"],
                "label": ["Inter"]
            },
        },
    },

    plugins: [forms],
};
