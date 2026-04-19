import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accent2: "rgb(var(--color-accent-2) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        stroke: "rgb(var(--color-stroke) / <alpha-value>)"
      },
      boxShadow: {
        soft: "0 35px 90px -55px rgb(0 0 0 / 0.65)",
        glow: "0 0 0 1px rgb(255 255 255 / 0.14), 0 28px 70px -50px rgb(0 0 0 / 0.7), inset 0 0 0 1px rgb(255 255 255 / 0.06)",
        halo: "0 0 90px -35px rgb(199 163 90 / 0.45)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 12% 18%, rgb(199 163 90 / 0.18), transparent 55%), radial-gradient(circle at 80% 12%, rgb(221 193 130 / 0.2), transparent 50%), radial-gradient(circle at 55% 88%, rgb(24 28 46 / 0.2), transparent 55%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" }
        }
      },
      animation: {
        float: "float 12s ease-in-out infinite",
        shimmer: "shimmer 10s ease-in-out infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
