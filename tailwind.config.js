import defaultTheme from "tailwindcss/defaultTheme";
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Modern blue/cyan theme
        primary: "#0ea5e9", // sky-500
        secondary: "#06b6d4", // cyan-500
        accent: "#f59e42", // orange-400
        success: "#22c55e", // green-500
        warning: "#fbbf24", // yellow-400
        error: "#ef4444", // red-500
        lightText: "#64748b", // slate-500
        destructive: "#dc2626", // red-600
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        grayBg: "#f8fafc",
      },
      boxShadow: {
        testShadow: "0px 0px 54px -13px rgba(0,0,0,0.7)",
        soft: "0 6px 24px rgba(2, 6, 23, 0.06)",
      },
      fontFamily: {
        sans: ["Inter", "Open Sans", ...defaultTheme.fontFamily.sans],
        titleFont: ["Poppins", "SUSE", "sans-serif"],
      },
    },
  },
  plugins: [],
};
