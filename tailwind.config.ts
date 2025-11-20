import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#F3F4F6",
        blush: "#FBE7E7",
        denim: "#4A5BD7"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        display: ["var(--font-display)", "Playfair Display", "serif"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        sway: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(1.5deg)" }
        },
        stepForward: {
          "0%": { transform: "translateX(12%) scale(0.95)", opacity: "0" },
          "60%": { opacity: "1" },
          "100%": { transform: "translateX(0) scale(1)", opacity: "1" }
        },
        corridorWalk: {
          "0%": { transform: "translateX(-4%)" },
          "100%": { transform: "translateX(4%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        sway: "sway 8s ease-in-out infinite",
        stepForward: "stepForward 1.6s ease-out forwards",
        corridorWalk: "corridorWalk 8s ease-in-out infinite alternate"
      }
    }
  },
  plugins: []
};

export default config;
