import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Banking/Finance theme
        primary: {
          50: '#f0f5ff',
          100: '#e0ebff',
          200: '#c7d9ff',
          300: '#a4c5ff',
          400: '#7ba9ff',
          500: '#4a7cff',
          600: '#366092',
          700: '#274184',
          800: '#1f306d',
          900: '#192959',
        },
        secondary: {
          50: '#f5f7fa',
          100: '#eaeff5',
          200: '#d5deeb',
          300: '#b0bdd5',
          400: '#8a9cbf',
          500: '#647ca9',
          600: '#4a5d93',
          700: '#3a467d',
          800: '#2d3667',
          900: '#232955',
        },
        success: {
          50: '#f0fdf4',
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'sm-dark': '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
        'md-dark': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg-dark': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
export default config
