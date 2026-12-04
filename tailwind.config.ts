import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          brand: "var(--mc-teal)",
          dark: "var(--mc-teal-dark)",
          light: "var(--mc-teal-light)",
        },
        coral: {
          brand: "var(--mc-coral)",
        },
        surface: {
          bg: "var(--mc-bg)",
          soft: "var(--mc-bg-soft)",
          navy: "var(--mc-navy)",
        },
        ink: {
          primary: "var(--mc-text)",
          secondary: "var(--mc-text-secondary)",
        },
        amber: {
          rating: "var(--mc-amber)",
        },
        mint: {
          verified: "var(--mc-mint)",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
      },
      borderRadius: {
        glass: "28px",
        "glass-lg": "36px",
        "glass-sm": "24px",
      },
      boxShadow: {
        "glass-light":
          "0 24px 60px -15px rgba(31, 42, 55, 0.12), 0 8px 24px -8px rgba(14, 124, 134, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.7)",
        "glass-dark":
          "0 24px 60px -15px rgba(0, 0, 0, 0.55), 0 0 36px -10px rgba(14, 124, 134, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.22)",
        "glass-elevated":
          "0 32px 72px -16px rgba(14, 124, 134, 0.22), 0 12px 32px -10px rgba(31, 42, 55, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.65)",
        "coral-glow":
          "0 14px 32px -8px rgba(255, 122, 89, 0.45), inset 0 1px 0 0 rgba(255, 255, 255, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
