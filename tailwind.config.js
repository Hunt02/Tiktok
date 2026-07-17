/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        deck: "#0B0F14",
        panel: "#12181F",
        line: "#232B34",
        paper: "#ECE7DC",
        amber: "#FFB020",
        amberDim: "#8A5E19",
        signal: "#3DDC97",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
