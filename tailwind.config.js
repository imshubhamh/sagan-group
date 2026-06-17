/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        blue: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
        },
        brand: {
          blue:     '#2563EB',
          amber:    '#D97706',
          green:    '#16A34A',
          purple:   '#7C3AED',
          pink:     '#DB2777',
          bg:       '#F5F6FA',
          text:     '#0F172A',
          muted:    '#64748B',
          border:   '#E2E8F0',
        }
      },
      screens: {
        xs: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1400px',
      },
      animation: {
        'float-up':  'floatUp 0.7s ease both',
        'fade-in':   'fadeIn 0.8s ease both',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        floatUp: { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.06)',
        hover: '0 16px 48px rgba(37,99,235,0.10)',
        blue: '0 8px 24px rgba(37,99,235,0.28)',
      }
    }
  },
  plugins: [],
}
