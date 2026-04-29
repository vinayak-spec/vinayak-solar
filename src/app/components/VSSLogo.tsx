import { useTheme } from "../context/ThemeContext";

interface VSSLogoProps {
    /** height in pixels */
    height?: number;
    /** max-width cap */
    maxWidth?: number;
    className?: string;
}

/**
 * Theme-aware company logo.
 * – Light mode : renders directly on the light background.
 * – Dark mode  : wraps in a white pill so the light-background image stays legible.
 */
export function VSSLogo({ height = 38, maxWidth = 150, className = "" }: VSSLogoProps) {
    const { isDark } = useTheme();

    return (
        <div
            className={`flex items-center justify-center shrink-0 rounded-xl overflow-hidden ${className}`}
            style={{
                // background: isDark ? "rgba(255,255,255,0.96)" : "transparent",
                padding: isDark ? "3px 8px" : "0",
                // boxShadow: isDark ? "0 0 16px rgba(245,158,11,0.30)" : "none",
                transition: "all 0.4s ease",
            }}>
            <img
                src={"Images/logo.png"}
                alt="Vinayak Solar System & Security"
                style={{
                    height,
                    maxWidth,
                    objectFit: "contain",
                    objectPosition: "left center",
                    display: "block",
                }}
                draggable={false}
            />
        </div>
    );
}

