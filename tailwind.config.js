/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0b0d12",
        card: "#121622",
        muted: "#1a2030",
        text: "#e7ebf6",
        sub: "#9aa3b2",
        acc: "#5b8cff",
        ok: "#36c36c",
        bad: "#ff5b7f"
      },
      boxShadow: {
        soft: "0 6px 24px rgba(0,0,0,.25)"
      },
      borderRadius: {
        xl2: "1rem"
      }
    },
  },
  plugins: [],
}
