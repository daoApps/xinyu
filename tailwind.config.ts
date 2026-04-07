import type { Config } from "tailwindcss"

const config: Config = {
    darkMode: ["class"],
    content: [
        './index.html',
        './src/**/*.{ts,tsx}',
        '../../packages/shared/src/**/*.{ts,tsx}',
        '../../packages/ui/src/**/*.{ts,tsx}',
    ],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            fontFamily: {
                sans: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
                serif: ['"Noto Serif SC"', '"STSong"', 'Georgia', 'serif'],
            },
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                warm: {
                    DEFAULT: "hsl(var(--warm))",
                    foreground: "hsl(var(--warm-foreground))",
                    light: "hsl(var(--warm-light))",
                    muted: "hsl(var(--warm-muted))",
                },
                lavender: {
                    DEFAULT: "hsl(var(--lavender))",
                    foreground: "hsl(var(--lavender-foreground))",
                    light: "hsl(var(--lavender-light))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
                xl: "calc(var(--radius) + 4px)",
                "2xl": "calc(var(--radius) + 8px)",
            },
            keyframes: {
                "float": {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" },
                },
                "breathe": {
                    "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
                    "50%": { opacity: "1", transform: "scale(1.02)" },
                },
                "fade-in-up": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "fade-in": {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                "shimmer": {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
                "pulse-soft": {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.7" },
                },
                "card-flip": {
                    "0%": { transform: "rotateY(0deg)" },
                    "100%": { transform: "rotateY(180deg)" },
                },
            },
            animation: {
                "float": "float 4s ease-in-out infinite",
                "breathe": "breathe 4s ease-in-out infinite",
                "fade-in-up": "fade-in-up 0.6s ease-out forwards",
                "fade-in": "fade-in 0.5s ease-out forwards",
                "shimmer": "shimmer 3s ease-in-out infinite",
                "pulse-soft": "pulse-soft 3s ease-in-out infinite",
            },
            boxShadow: {
                "warm": "0 4px 20px -4px hsl(var(--primary) / 0.15)",
                "warm-lg": "0 10px 40px -10px hsl(var(--primary) / 0.2)",
                "warm-glow": "0 0 30px hsl(var(--primary) / 0.12)",
                "card-hover": "0 12px 32px -8px hsl(var(--primary) / 0.18)",
                "lavender": "0 4px 20px -4px hsl(var(--lavender) / 0.2)",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
}

export default config
