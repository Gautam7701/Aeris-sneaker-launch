import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-space)", "Inter", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      colors: {
        void: "#030407",
        neon: "#00e5ff",
        cobalt: "#1b61ff",
        frost: "#e9fbff",
      },
      boxShadow: {
        neon: "0 0 32px rgba(0,229,255,.35), inset 0 0 22px rgba(0,229,255,.08)",
      },
    },
  },
  plugins: [],
};

export default config;
