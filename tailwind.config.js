/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          light: "#f8fafc",
          dark: "#020617"
        }
      }
    }
  },
  plugins: []
};
