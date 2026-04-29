import { useEffect, useState } from "react";
import { AppContext, type BeforeInstallPromptEvent } from "../AppContext";

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [pwaInstallPrompt, setPwaInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [pwaInstallDismissed, setPwaInstallDismissed] = useState(false);

    const [scrolled, setScrolled] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const [isInstalled, setIsInstalled] = useState(() => {
        if (typeof window !== "undefined") {
            return window.matchMedia("(display-mode: standalone)").matches;
        }
        return false;
    });
    useEffect(() => {
        // Listen for install prompt
        const handler = (e: Event) => {
            e.preventDefault();
            setPwaInstallPrompt(e as BeforeInstallPromptEvent);
        };

        window.addEventListener("beforeinstallprompt", handler);
        window.addEventListener("appinstalled", () => setIsInstalled(true));

        // Scroll listener
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("beforeinstallprompt", handler);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("appinstalled", () => setIsInstalled(true));
        };
    }, []);

    const dismissPwaInstall = () => {
        setPwaInstallDismissed(true);
        setPwaInstallPrompt(null);
    };

    const triggerInstall = async () => {
        if (!pwaInstallPrompt) return;
        await pwaInstallPrompt.prompt();
        const { outcome } = await pwaInstallPrompt.userChoice;
        if (outcome === "accepted") setIsInstalled(true);
        setPwaInstallPrompt(null);
    };

    return (
        <AppContext.Provider
            value={{
                mobileMenuOpen,
                pwaInstallPrompt,
                pwaInstallDismissed,
                isInstalled,
                scrolled,
                activeFilter,
                setMobileMenuOpen,
                setPwaInstallPrompt,
                dismissPwaInstall,
                triggerInstall,
                setScrolled,
                setActiveFilter,
            }}>
            {children}
        </AppContext.Provider>
    );
}
