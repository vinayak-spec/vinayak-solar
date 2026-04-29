import { useEffect, useState } from "react";
import { ThemeContext, type Theme } from "../ThemeContext";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            const stored = localStorage.getItem("vss-theme");
            return (stored as Theme) || "dark";
        } catch {
            return "dark";
        }
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
            root.classList.remove("light-mode");
            document.body.style.background = "#03071a";
            document.body.style.color = "#ffffff";
        } else {
            root.classList.remove("dark");
            root.classList.add("light-mode");
            document.body.style.background = "#eef2ff";
            document.body.style.color = "#050b1a";
        }
        try {
            localStorage.setItem("vss-theme", theme);
        } catch {
            // ignore
        }
    }, [theme]);

    const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
            {children}
        </ThemeContext.Provider>
    );
}
