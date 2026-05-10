/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Admin (dark) palette — untouched
        background: "#0a0a0f",
        surface: "#0f0f1a",
        surface2: "#1a1a2e",
        accent: "#00d4ff",
        accent2: "#7c3aed",
        textprimary: "#e2e8f0",
        textmuted: "#64748b",
        bordercol: "#1e293b",
        success: "#10b981",
        error: "#ef4444",

        // Corporate (light) palette for the public portfolio
        navy: {
          DEFAULT: "#0b1f3a",
          deep: "#06152a",
          soft: "#15315b",
          mute: "#5a6b85",
        },
        gold: {
          DEFAULT: "#c9a44a",
          light: "#e3c878",
          deep: "#a07f2a",
        },
        ivory: "#f7f5ef",
        paper: "#ffffff",
        line: "#e6e3da",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
      keyframes: {
        blink: { "0%, 50%": { opacity: "1" }, "51%, 100%": { opacity: "0" } },
        float: { "0%, 100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(20px,-30px)" } },
        "float-alt": { "0%, 100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(-25px,20px)" } },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 12px #00d4ff66, 0 0 30px #00d4ff33" },
          "50%": { boxShadow: "0 0 24px #00d4ffaa, 0 0 50px #00d4ff66" },
        },
        bounceArrow: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(10px)" } },
        spinSlow: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        shimmer: { "0%": { backgroundPosition: "-400px 0" }, "100%": { backgroundPosition: "400px 0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        float: "float 9s ease-in-out infinite",
        "float-alt": "float-alt 11s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        bounceArrow: "bounceArrow 1.6s ease-in-out infinite",
        spinSlow: "spinSlow 18s linear infinite",
        shimmer: "shimmer 1.4s linear infinite",
      },
    },
  },
  plugins: [],
};
