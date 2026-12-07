import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1200px" },
    },
    extend: {
      colors: {
        bg: v("bg"),
        fg: v("fg"),
        muted: v("muted"),
        line: v("line"),
        card: v("card"),
        accent: v("accent"),
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        load: { "0%": { transform: "scaleX(0)" }, "100%": { transform: "scaleX(1)" } },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "none" },
        },
      },
      animation: {
        load: "load 0.85s cubic-bezier(0.6, 0, 0.2, 1) forwards",
        "fade-up": "fade-up 0.45s ease both",
      },
    },
  },
  plugins: [],
} satisfies Config;
