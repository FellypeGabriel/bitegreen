/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#4CAF50",
        "highlight": "#FFC107",
        "background-light": "#F5F5F5",
        "background-dark": "#121212",
        "text-primary-light": "#212121",
        "text-primary-dark": "#E0E0E0",
        "text-secondary-light": "#757575",
        "text-secondary-dark": "#BDBDBD",
        "border-light": "#E0E0E0",
        "border-dark": "#424242",
        "input-bg-light": "#FFFFFF",
        "input-bg-dark": "##223129",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "poppins": ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "sm": "6px",
        "md": "12px",
        "lg": "0.75rem",
        "xl": "1rem",
        "full": "9999px"
      },
      fontSize: {
          'h1-mobile': '22px',
          'h2-mobile': '18px',
          'body-mobile': '15px',
          'caption-mobile': '12px',
          'badge': '12px',
      },
      boxShadow: {
          'soft-card': '0 4px 20px rgba(0, 0, 0, 0.06)',
          'pin-shadow': '0px 2px 8px rgba(0, 0, 0, 0.15)',
          'pin-highlight-shadow': '0px 0px 0px 4px rgba(245, 158, 11, 0.3)',
          'nav': '0 -1px 3px 0 rgb(0 0 0 / 0.05), 0 -1px 2px -1px rgb(0 0 0 / 0.05)',
          'drawer': '0 -4px 20px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}