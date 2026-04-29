import { createContext, useContext } from "react";

interface AppState {
    mobileMenuOpen: boolean;
    pwaInstallPrompt: BeforeInstallPromptEvent | null;
    pwaInstallDismissed: boolean;
    isInstalled: boolean;
    scrolled: boolean;
    activeFilter: string;
}

interface AppContextType extends AppState {
    setMobileMenuOpen: (open: boolean) => void;
    setPwaInstallPrompt: (event: BeforeInstallPromptEvent | null) => void;
    dismissPwaInstall: () => void;
    triggerInstall: () => Promise<void>;
    setScrolled: (scrolled: boolean) => void;
    setActiveFilter: (filter: string) => void;
}

// Extend the Window interface
export interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used within AppProvider");
    return context;
}

