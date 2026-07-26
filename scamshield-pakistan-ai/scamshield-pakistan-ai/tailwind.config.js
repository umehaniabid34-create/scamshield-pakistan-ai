/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B0F17",
          900: "#10151F",
          800: "#161D2B",
          700: "#1C2436",
          600: "#293246",
        },
        mist: {
          400: "#8B93A7",
          300: "#AAB1C2",
          100: "#EDEFF3",
        },
        safe: {
          DEFAULT: "#2DD4A7",
          dim: "#1B8F72",
        },
        warn: {
          DEFAULT: "#F5A623",
        },
        danger: {
          DEFAULT: "#FF5D5D",
          dim: "#C23D3D",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -8px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
