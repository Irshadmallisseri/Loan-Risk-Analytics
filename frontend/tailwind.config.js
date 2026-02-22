/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        card: "#1e293b",
        accentGreen: "#22c55e",
        accentRed: "#ef4444",
        textPrimary: "#f1f5f9",
        mutedText: "#94a3b8"
      },
      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.25)"
      },
      borderRadius: {
        xl: "14px"
      }
    }
  },
  plugins: []
};