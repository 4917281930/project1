import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06080d",
        panel: "#0c111b",
        panel2: "#111827",
        line: "rgba(148, 163, 184, 0.18)",
        muted: "#98a2b3",
        bitcoin: "#f7931a",
        cyan: "#20d5d2"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.32)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
