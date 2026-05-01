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
      padding: '24px',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
      },
    },
    extend: {
      colors: {
        'theme-bg': '#FDFBF7',
        'theme-surface': '#FFFFFF',
        'theme-main': '#2D3748',
        'theme-muted': '#718096',
        'theme-accent': '#FF7B00',
        'theme-accent-hover': '#E06C00',
        'theme-accent-light': 'rgba(255, 123, 0, 0.1)',
        'theme-border': '#E2E8F0',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'accent': '0 4px 14px 0 rgba(255, 123, 0, 0.39)',
        'accent-hover': '0 6px 20px rgba(255, 123, 0, 0.23)',
      },
      animation: {
        'fade-up': 'fadeInUp 0.8s ease forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        }
      }
    },
  },
  plugins: [],
}
