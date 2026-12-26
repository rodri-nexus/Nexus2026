/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        pgt: ["var(--pg-t)", "Impact", "sans-serif"],
        pgs: ["var(--pg-s)", "cursive"],
      },
      colors: {
        nevux: {
          green: "#10B981",
          dark: "#0a0a0a",
          card: "#111111",
          border: "#1f1f1f",
        },
        // App de Power Gym (app/app-gym)
        pg: {
          bg: "#07050c",
          card: "#0e0a18",
          card2: "#151026",
          line: "#231b3a",
          vio: "#9d3cff",
          vio2: "#c59bff",
          lima: "#a6f01e",
          gris: "#9a93ad",
        },
      },
    },
  },
  plugins: [],
};
