export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        palette4: "#c684a0",
        darkOverlay: "rgba(0,0,0,0.85)",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        opensans: ["Open Sans", "sans-serif"],
      },
      borderRadius: {
        nice: "20px",
        pill: "50px",
      },
    },
  },
  plugins: [],
};
