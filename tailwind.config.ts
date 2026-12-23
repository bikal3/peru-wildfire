import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // keep in sync with :root in app/globals.css
      colors: {
        paper: "#f4efe6",
        "paper-2": "#ebe3d5",
        ink: "#1c1917",
        "ink-soft": "#57534e",
        "ink-faint": "#8a837b",
        line: "rgba(28, 25, 23, 0.12)",
        char: "#15110e",
        ember: "#d9480f",
        "ember-deep": "#9a2a0a",
        flame: "#f59f00",
        moss: "#2f5d46",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
