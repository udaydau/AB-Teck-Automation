import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#003366", // Navy Blue (Industrial/Trust)
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#facc15", // Industrial Yellow/Gold
                    foreground: "#1f2937",
                },
                accent: {
                    DEFAULT: "#e11d48", // Alert/Action Red
                    foreground: "#ffffff",
                },
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
