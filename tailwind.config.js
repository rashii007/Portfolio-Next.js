/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0D12",
        "ink-2": "#10141C",
        teal: { DEFAULT: "#5EEAD4", dim: "#2DD4BF" },
        indigo: "#818CF8",
        mute: "#8B93A7",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
