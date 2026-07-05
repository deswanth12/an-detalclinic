import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102334",
        ocean: "#0d5c8c",
        aqua: "#00a7a5",
        pearl: "#f6fbfc",
        mist: "#e8f5f7",
        gold: "#c9a55c"
      },
      boxShadow: {
        premium: "0 24px 70px rgba(16, 35, 52, 0.14)",
        soft: "0 16px 40px rgba(13, 92, 140, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"]
      },
      backgroundImage: {
        "hero-sheen": "linear-gradient(120deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.83) 43%, rgba(246,251,252,0.34) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
