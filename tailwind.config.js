/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "../frontend/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // ── Color Palette ──────────────────────────────────────────────────
      colors: {
        primary:            '#0F5B4F',
        secondary:          '#DDEB7B',
        gold:               '#D4AF37',
        background:         '#F6F8F5',
        surface:            '#FFFFFF',
        border:             '#E8ECE7',
        'text-primary':     '#1E1E1E',
        'text-secondary':   '#6B7280',
        success:            '#8BCF9B',
        warning:            '#F4D06F',
        error:              '#E57373',
      },
      fontFamily: {
        sans:      ['Inter', 'sans-serif'],
        heading:   ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'soft':         '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'elevated':     '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        'card':    '24px',
        'input':   '16px',
        'btn':     '14px',
        'modal':   '28px',
      },
      animation: {
        'fade-in':    'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
