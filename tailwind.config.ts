import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#075C3B",
          deep: "#05432B",
          light: "#0A734B",
        },
        emerald: {
          brand: "#159B70",
          dark: "#0F7A57", // WCAG AA accessible on Soft Ivory / White
          light: "#1FB383",
        },
        leaf: {
          DEFAULT: "#69B956",
          soft: "#85CA74",
        },
        ivory: {
          DEFAULT: "#F5F7F2",
          dark: "#E8EEE2",
          border: "#D8E1D2",
        },
        charcoal: {
          DEFAULT: "#171F1B",
          muted: "#47554E", // WCAG AA >= 4.5:1 on Soft Ivory / White
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.18em",
      },
      boxShadow: {
        editorial: "0 12px 32px -12px rgba(7, 92, 59, 0.10)",
        card: "0 4px 20px -4px rgba(7, 92, 59, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
