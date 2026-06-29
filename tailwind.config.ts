import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0B0E1A",
        deep: "#11152B",
        dusk: "#171C36",
        fog: "#E7E9F5",
        mist: "#9BA3C7",
        amber: {
          DEFAULT: "#FFB347",
          dim: "#B6803B",
        },
        magenta: {
          DEFAULT: "#FF4D8D",
          dim: "#B23864",
        },
        teal: {
          DEFAULT: "#2DD4BF",
          dim: "#1F9A8C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "campus-glow":
          "radial-gradient(circle at 50% 0%, rgba(255,179,71,0.16), transparent 55%), radial-gradient(circle at 85% 20%, rgba(255,77,141,0.12), transparent 45%), radial-gradient(circle at 10% 80%, rgba(45,212,191,0.10), transparent 45%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(255,179,71,0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        flicker: "flicker 3s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
