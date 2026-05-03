import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#020712",
        navy: "#06172b",
        cyan: "#00e5ff",
        ice: "#e9fbff"
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 229, 255, 0.2)"
      },
      backgroundImage: {
        "cyber-grid":
          "linear-gradient(rgba(0,229,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.07) 1px, transparent 1px)",
        "radial-cyan": "radial-gradient(circle at center, rgba(0,229,255,.22), transparent 58%)"
      }
    }
  },
  plugins: []
};

export default config;
