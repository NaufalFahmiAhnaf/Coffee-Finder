/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDFBF7', // Cream / Warm Off-white
        surface: '#FFFFFF',
        'surface-subtle': '#F8F6F0',
        primary: '#A84B00', // Accessible Warm Caramel (5.2:1 contrast against white)
        'primary-hover': '#873C00',
        'primary-light': '#FFF5EB',
        'primary-border': '#FED7AA',
        textMain: '#2C3E50', // Deep Coffee Brown (10.4:1 contrast)
        textMuted: '#526061', // High contrast secondary text (5.1:1 contrast)
        'border-default': '#E2E8F0',
        'border-focus': '#A84B00',
        success: '#1E7E45',
        warning: '#B45309',
        error: '#C53030',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      minHeight: {
        'touch': '44px',
      },
      minWidth: {
        'touch': '44px',
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(44, 62, 80, 0.06), 0 2px 6px -1px rgba(44, 62, 80, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(168, 75, 0, 0.12), 0 4px 10px -2px rgba(44, 62, 80, 0.06)',
        'modal': '0 25px 50px -12px rgba(44, 62, 80, 0.25)',
      }
    },
  },
  plugins: [],
}