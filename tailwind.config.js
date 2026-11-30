import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{tsx,ts,jsx,js}',
    ],

    theme: {
        extend: {
            colors: {
                jalmex: {
                    50: '#F2FBF6',
                    100: '#E3F5EB',
                    200: '#C2EBD2',
                    500: '#19A95B',
                    600: '#138E4A',
                    700: '#0D7A3E', // Verde Institucional Oficial
                    800: '#0A6232',
                    900: '#063D1F',
                },
                accent: {
                    50: '#FEECEE',
                    100: '#FCD7DA',
                    600: '#D32F2F', // Rojo Corporativo Oficial
                    700: '#B71C1C',
                },
                wa: {
                    DEFAULT: '#25D366',
                    dark: '#1EBE5D',
                },
            },
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Inter', ...defaultTheme.fontFamily.sans],
                heading: ['Plus Jakarta Sans', ...defaultTheme.fontFamily.sans],
            },
        },
    },

    plugins: [forms],
};
