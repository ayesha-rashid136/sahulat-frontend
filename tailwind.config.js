const brown = { 50: "#FBF6F1", 100: "#F3E6D9", 200: "#E6CDB4", 300: "#D2AB84", 400: "#B88458", 500: "#9A6740", 600: "#7D4F2F", 700: "#623C25", 800: "#4A2C1B", 900: "#331D12" };
const stone = { 50: "#FAF8F5", 100: "#F3EFEA", 200: "#E5DED6", 300: "#D0C6BA", 400: "#A69A8C", 500: "#7D7266", 600: "#5F564D", 700: "#4A423B", 800: "#2F2924", 900: "#1E1A17" };
const tan = { 50: "#FDF8EE", 100: "#F9EDD3", 200: "#F1DAA8", 300: "#E6C27A", 400: "#D8A752", 500: "#C48B34", 600: "#A06D26", 700: "#7E5420", 800: "#61411D", 900: "#4A3219" };

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#6B4226", deep: "#3E2415", soft: "#F1E4D6" },
        gold: { DEFAULT: "#D4A373", soft: "#F8EBDD" },
        ink: "#2A1810",
        paper: "#FBF8F4",
        // old green/blue/purple classes now render as brown or tan, so the whole app follows the new theme
        emerald: brown, sky: brown, blue: brown, indigo: brown,
        amber: tan, orange: tan, violet: tan, fuchsia: tan,
        slate: stone,
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        body: ["Figtree", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 40px -16px rgba(107,66,38,0.55)",
        gold: "0 18px 40px -16px rgba(212,163,115,0.7)",
      },
    },
  },
  plugins: [],
};
