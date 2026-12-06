/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ink: {
          950: "#070A0F",
          900: "#0B111A",
          850: "#0E1621",
          800: "#121C28",
          700: "#1A2634",
          600: "#26333F",
        },
        hair: "rgba(150, 180, 200, 0.14)",
        mist: {
          100: "#E8EFF6",
          200: "#C3CFDB",
          300: "#95A5B6",
          400: "#6E7F92",
        },
        signal: {
          DEFAULT: "#2FD6C1",
          bright: "#4CF0DA",
          deep: "#12A392",
        },
        ember: {
          DEFAULT: "#F2B857",
          bright: "#FFD486",
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-sm": ["2.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display": ["3.5rem", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-lg": ["4.75rem", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        measure: "68ch",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pulse-line": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.9" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(600%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.8s ease-out both",
        "pulse-line": "pulse-line 3.5s ease-in-out infinite",
        scan: "scan 6s linear infinite",
      },
    },
  },
  plugins: [],
};
