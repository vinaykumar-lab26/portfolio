import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0a",
        surface: "#141414",
        elevated: "#1c1c1c",
        border: "#262626",
        text: {
          primary: "#f5f1e8",
          secondary: "#a3a097",
          muted: "#6b6b66",
        },
        accent: {
          DEFAULT: "#d4a574",
          bright: "#e8b988",
          dim: "#9c7a55",
        },
      },
      fontFamily: {
        serif: ["var(--font-instrument)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
