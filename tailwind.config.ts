import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hueso: "#F7F3EC",
        beige: "#E4D9C7",
        terracota: "#B5643F",
        oliva: "#4E5B43",
        tinta: "#2B2622",
        arena: "#CDBCA3",
        crema: "#FBF8F2"
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        suave: "0 18px 50px -24px rgba(43, 38, 34, 0.35)",
        papel: "0 1px 0 rgba(43, 38, 34, 0.08)"
      },
      maxWidth: {
        contenido: "78rem"
      },
      keyframes: {
        pulso: {
          "0%, 100%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.18)" }
        },
        aparecer: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        pulso: "pulso 420ms ease-out",
        aparecer: "aparecer 260ms ease-out"
      }
    }
  },
  plugins: []
};

export default config;
