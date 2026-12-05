import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        nsi: {
          navy: "#0A2540",
          ink: "#07192C",
          deep: "#0C3358",
          blue: "#1B4F8A",
          royal: "#1D4ED8",
          sky: "#3B82F6",
          ice: "#E8F1FB",
          teal: "#0F766E",
          mint: "#14B8A6",
          gold: "#C9A227",
          sand: "#E8D48B",
          cream: "#F6F3EC",
          mist: "#E7EEF6",
          paper: "#FBFCFF",
          slate: "#475569",
        },
      },
      fontFamily: {
        sans: ["Avenir Next", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Iowan Old Style", "Palatino Linotype", "Palatino", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(10, 37, 64, 0.18)",
        lift: "0 18px 40px -16px rgba(10, 37, 64, 0.28)",
        gold: "0 8px 24px -10px rgba(201, 162, 39, 0.55)",
      },
      backgroundImage: {
        "nsi-hero":
          "linear-gradient(135deg, rgba(7,25,44,0.82) 0%, rgba(12,51,88,0.55) 48%, rgba(15,118,110,0.35) 100%)",
        "nsi-panel":
          "radial-gradient(1200px 400px at 10% -10%, rgba(59,130,246,0.16), transparent), radial-gradient(800px 300px at 100% 0%, rgba(20,184,166,0.12), transparent)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        rise: "rise 0.55s ease-out both",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
