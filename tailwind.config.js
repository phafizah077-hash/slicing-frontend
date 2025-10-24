import formsPlugin from '@tailwindcss/forms';
import defaultTheme from 'tailwindcss/defaultTheme.js'; // <-- .js ditambahkan di sini

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,css}",
  ],
  darkMode: 'class', // Menggunakan 'class' untuk dark mode
  theme: {
    extend: {
      colors: {
        // Palet Warna Kustom berdasarkan Desain
        // Menggunakan sintaks v3 dengan channel warna untuk opacity
        
        // Warna Primer (Orange Khas)
        primary: {
          DEFAULT: '#D95D39', // Orange utama
          dark: '#E07A5F',     // Varian lebih cerah untuk dark mode
          content: '#FFFFFF', // Teks di atas warna primer
        },
        
        // Warna Sekunder (Dark Grey/Brown)
        secondary: {
          DEFAULT: '#3A3A3A', // Digunakan di header/nav
          dark: '#4F4F4F',     // Varian dark mode
          content: '#FFFFFF', // Teks di atas warna sekunder
        },
        
        // Warna Aksen (Merah untuk badge 'New')
        accent: {
          DEFAULT: '#D90429',
          dark: '#F7254C',
          content: '#FFFFFF',
        },

        // Warna Netral
        neutral: {
          DEFAULT: '#3D4451', // Abu-abu gelap netral
          dark: '#2A2E37',     // Varian dark mode
          content: '#FFFFFF',
        },

        // Warna Latar (Base)
        'base-100': {
          DEFAULT: '#FFFFFF', // Latar putih
          dark: '#1D1D1D',     // Latar gelap untuk dark mode
        },
        'base-200': {
          DEFAULT: '#F9FAFB', // Putih gading/abu-abu sangat muda
          dark: '#2C2C2C',     // Latar gelap sekunder
        },
        'base-300': {
          DEFAULT: '#F3F4F6',
          dark: '#3A3A3A',
        },

        // Warna Teks (Base Content)
        'base-content': {
          DEFAULT: '#212121', // Teks utama (hitam/abu gelap)
          dark: '#E0E0E0',     // Teks utama di dark mode (putih/abu muda)
        },
        'base-content-secondary': {
          DEFAULT: '#5A5A5A', // Teks sekunder (abu-abu)
          dark: '#B0B0B0',     // Teks sekunder di dark mode
        },

        // Warna Semantik (Saya buat berdasarkan estetika desain)
        info: {
          DEFAULT: '#3ABFF8',
          dark: '#5ACDFA',
          content: '#002B3D',
        },
        success: {
          DEFAULT: '#36D399',
          dark: '#4ADEA9',
          content: '#003020',
        },
        warning: {
          DEFAULT: '#FBBD23',
          dark: '#FACC4A',
          content: '#382800',
        },
        danger: {
          DEFAULT: '#F87272',
          dark: '#FA8F8F',
          content: '#3D0000',
        },
      },
      fontFamily: {
        // Font Sans-serif (Inter) untuk body/UI
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        // Font Serif (Playfair Display) untuk heading
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      // Menambahkan backgroundImage untuk Hero
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
      },
      // Kustomisasi untuk container agar pas dengan desain
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
        },
      },
    },
  },
  plugins: [
    formsPlugin, // Plugin untuk styling form
  ],
};

