import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#00C896",
          dark: "#00A87E",
          light: "#00E6AD",
        },
        secondary: {
          DEFAULT: "#6366F1",
          dark: "#4F46E5",
        },
        accent: "#F59E0B",
        danger: {
          DEFAULT: "#EF4444",
          dark: "#DC2626",
        },
        dark: {
          bg: "#030712",
          secondary: "#0A0F1E",
          card: "#0F172A",
          hover: "#1E293B",
          border: "#334155",
        },
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #00C896, #6366F1)",
        "grad-danger": "linear-gradient(135deg, #F59E0B, #EF4444)",
        "grad-cool": "linear-gradient(135deg, #6366F1, #EC4899)",
        "grad-warm": "linear-gradient(135deg, #F59E0B, #F97316)",
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "bounce-slow": "bounce 2s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        shimmer: "shimmer 1.5s infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(0,200,150,0.3)",
          },
          "50%": {
            boxShadow: "0 0 40px rgba(0,200,150,0.8)",
          },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        primary: "0 0 30px rgba(0, 200, 150, 0.3)",
        secondary: "0 0 30px rgba(99, 102, 241, 0.3)",
        card: "0 8px 32px rgba(0, 0, 0, 0.4)",
        "glow-lg": "0 0 60px rgba(0, 200, 150, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
