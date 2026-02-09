/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
        "./index.html",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#2b4bee",
                "background-light": "#f6f6f8",
                "background-dark": "#101322",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"],
                "body": ["Plus Jakarta Sans", "sans-serif"]
            },
            borderRadius: {
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem"
            },
            backgroundImage: {
                'mesh': "radial-gradient(at 0% 0%, rgba(43, 75, 238, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(43, 75, 238, 0.1) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(43, 75, 238, 0.1) 0px, transparent 50%)"
            }
        },
    },
    plugins: [],
}
