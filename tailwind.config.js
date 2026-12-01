/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '16px',
        sm: '24px',
        lg: '32px',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1160px',
      },
    },
    extend: {
      colors: {
        'theme-bg': '#F4F6FA',
        'theme-surface': '#FFFFFF',
        'theme-main': '#1D1D1F',
        'theme-muted': '#6E6E73',
        'theme-accent': '#FF7A00',
        'theme-accent-hover': '#E56900',
        'theme-accent-light': 'rgba(255, 122, 0, 0.12)',
        'theme-border': 'rgba(255, 255, 255, 0.78)',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'system-ui', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 12px 36px -8px rgba(15, 23, 42, 0.09), inset 0 1.5px 1px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(255, 255, 255, 0.35)',
        'glass-lg': '0 22px 54px -14px rgba(15, 23, 42, 0.15), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.98), inset 0 -1px 2px rgba(255, 255, 255, 0.4)',
        'glass-pill': '0 6px 20px -4px rgba(15, 23, 42, 0.1), inset 0 1.5px 1px rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(255, 255, 255, 0.45)',
        'accent': '0 8px 22px -4px rgba(255, 122, 0, 0.42)',
        'accent-hover': '0 12px 28px -4px rgba(255, 122, 0, 0.5)',
      },
      animation: {
        'fade-up': 'fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float': 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(0.92)' },
        }
      }
    },
  },
  plugins: [],
}
