import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary)",
        "primary-hover": "var(--primary-hover)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        "surface-strong": "var(--surface-strong)",
        "t-primary": "var(--text-primary)",
        "t-secondary": "var(--text-secondary)",
        "t-muted": "var(--text-muted)",
        border: "var(--border)",
        "border-hover": "var(--border-hover)",
        overlay: "var(--overlay)",
        "card-bg": "var(--card-bg)",
        "input-bg": "var(--input-bg)",
        "badge-bg": "var(--badge-bg)",
        "footer-bg": "var(--footer-bg)",
        "chat-bg": "var(--chat-bg)",
      },
      fontFamily: {
        syne: ["var(--font-syne)"],
        sans: ["var(--font-dm-sans)"],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
