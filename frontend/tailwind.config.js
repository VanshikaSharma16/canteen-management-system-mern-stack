/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF7D29",
        "primary-dark": "#F95A2C",
        accent: "#FFD166",
        midnight: "#080E1A",
        "midnight-muted": "#10172A",
        "card-dark": "#182035",
        "card-light": "#1F2944",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(255, 125, 41, 0.35), transparent 50%), radial-gradient(circle at 80% 0%, rgba(255, 209, 102, 0.25), transparent 45%), linear-gradient(135deg, #060B16 0%, #0F172A 50%, #1F2944 100%)",
        "card-gradient":
          "linear-gradient(145deg, rgba(255, 125, 41, 0.15), rgba(255, 209, 102, 0.12))",
      },
      boxShadow: {
        glow: "0 25px 45px rgba(8, 14, 26, 0.55), inset 0 0 0 1px rgba(255, 255, 255, 0.05)",
        "button-glow":
          "0 10px 25px rgba(249, 90, 44, 0.45), 0 0 15px rgba(255, 209, 102, 0.35)",
      },
    },
  },
  plugins: [],
}

