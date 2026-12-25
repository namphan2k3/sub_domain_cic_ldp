import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#F77B44",
          "primary-hover": "#E86930",
          "primary-active": "#E45000",
          accent: "#FB5114",
          "accent-dark": "#C93C0A",
          amber: "#FD8A0C",
          gold: "#FFB005",
          "primary-light": "#FFF5F0",
          "primary-soft": "#FFF3EB",
          "primary-border": "#FFD5BF",
          "primary-ring": "#FFE2CF",
          navy: "#131B32",
          "navy-light": "#2B3245",
          footer: "#0B1B36",
        },
        surface: {
          soft: "#F8FAFC",
          warm: "#FFFBF8",
          editorial: "#F1F5F9",
        },
        ink: {
          primary: "#131B32",
          heading: "#1E1E1E",
          body: "#222222",
          muted: "#6A7387",
          subtle: "#94A3B8",
        },
        line: {
          DEFAULT: "#E2E8F0",
          warm: "#F3E6DC",
          input: "#CBD5E1",
          divider: "#F1F5F9",
        },
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "Open Sans", "Arial", "sans-serif"],
      },
      fontSize: {
        "display-hero": [
          "clamp(2rem, 3.2vw + 0.9rem, 2.625rem)",
          { lineHeight: "1.28", fontWeight: "700" },
        ],
        "heading-section": [
          "clamp(1.625rem, 2.5vw + 0.9rem, 2.5rem)",
          { lineHeight: "1.3", fontWeight: "700" },
        ],
        "heading-card": [
          "clamp(1.25rem, 1.4vw + 0.95rem, 1.5625rem)",
          { lineHeight: "1.35", fontWeight: "700" },
        ],
        "title-card": [
          "clamp(1.1875rem, 0.9vw + 0.95rem, 1.4375rem)",
          { lineHeight: "1.4", fontWeight: "700" },
        ],
        "nav-link": ["1.25rem", { lineHeight: "1.4", fontWeight: "700" }],
        "body-lead": ["1.1875rem", { lineHeight: "1.6" }],
        "body-std": ["1rem", { lineHeight: "1.6" }],
        "body-sub": ["1rem", { lineHeight: "1.6" }],
        "caption-pill": [
          "0.9375rem",
          { lineHeight: "1.5", fontWeight: "700" },
        ],
        "caption-min": ["0.875rem", { lineHeight: "1.55" }],
      },
      boxShadow: {
        card: "0 12px 32px rgba(19, 27, 50, 0.08)",
        "glow-orange": "0 22px 40px -26px rgba(201, 60, 10, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
