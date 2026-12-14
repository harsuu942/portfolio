/** @type {import('tailwindcss').Config} */

// One accent colour for the whole site. To try another accent, swap this scale
// (for example colors.blue or colors.emerald) and rebuild.
const brand = {
  50: "#fff7ed",
  100: "#ffedd5",
  200: "#fed7aa",
  300: "#fdba74",
  400: "#fb923c",
  500: "#f97316",
  600: "#c2410c",
  700: "#9a3412",
  800: "#7c2d12",
  900: "#431407",
  950: "#2a0d05",
};

module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        // Older components use several blue/indigo/sky/violet shades; they all
        // resolve to the single brand accent so the site reads as one colour.
        brand,
        blue: brand,
        indigo: brand,
        sky: brand,
        violet: brand,
        // Warmer, crisper neutrals in place of blue-grey slate.
        slate: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0a0a0a",
        },
      },
    },
  },
  plugins: [],
};
