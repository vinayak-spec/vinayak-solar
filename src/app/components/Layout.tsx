import { Suspense } from "react";
import { Outlet, useLocation } from "react-router";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { BackgroundOrbs } from "./BackgroundOrbs";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PWAInstall } from "./PWAInstall";
import { MarqueeBanner } from "./MarqueeBanner";
import { useTheme } from "../context/ThemeContext";

function PageLoader() {
    return (
        <div
            className="min-h-screen flex items-center justify-center"
            style={{ background: "transparent" }}>
            <div className="flex flex-col items-center gap-4">
                <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                    <div
                        className="w-5 h-5 rounded-full border-2 border-white border-t-transparent"
                        style={{ animation: "spin 1s linear infinite" }}
                    />
                </div>
                <p className="text-white/40 text-sm">Loading...</p>
            </div>
            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
}

const pageVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
};

export function Layout() {
    const location = useLocation();
    const { isDark } = useTheme();

    return (
        <div
            className="relative min-h-screen overflow-x-hidden"
            style={{
                background: isDark ? "#03071a" : "#eef2ff",
                transition: "background 0.5s ease",
            }}>
            {/* Background Visual Effects */}
            <BackgroundOrbs />

            {/* Noise / grain texture overlay for depth */}
            <div
                aria-hidden="true"
                style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 1,
                    pointerEvents: "none",
                    opacity: isDark ? 0.022 : 0.012,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "repeat",
                    backgroundSize: "128px 128px",
                }}
            />

            {/* Skip to main content (accessibility) */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-white focus:rounded-lg">
                Skip to main content
            </a>

            {/* Navigation */}
            <Navbar />

            {/* Trust Marquee Strip */}
            <div className="relative z-20" style={{ marginTop: "64px" }}>
                <MarqueeBanner />
            </div>

            {/* Main Content */}
            <main id="main-content" className="relative z-10">
                <Suspense fallback={<PageLoader />}>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={location.pathname}
                            className="relative"
                            initial="initial"
                            animate="enter"
                            exit="exit"
                            variants={pageVariants}>
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </Suspense>
            </main>

            {/* Footer */}
            <div className="relative z-10">
                <Footer />
            </div>

            {/* PWA Install Prompt */}
            <PWAInstall />
        </div>
    );
}

