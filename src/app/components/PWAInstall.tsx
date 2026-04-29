import { motion, AnimatePresence } from "motion/react";
import { FiDownload, FiX, FiZap } from "react-icons/fi";
import { useApp } from "../context/AppContext";

export function PWAInstall() {
    const {
        pwaInstallPrompt,
        pwaInstallDismissed,
        isInstalled,
        dismissPwaInstall,
        triggerInstall,
    } = useApp();

    const shouldShow = pwaInstallPrompt && !pwaInstallDismissed && !isInstalled;

    return (
        <AnimatePresence>
            {shouldShow && (
                <motion.div
                    className="pwa-banner"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                    <div
                        className="glass-strong rounded-2xl p-4 flex items-center gap-4"
                        style={{
                            background: "rgba(5, 11, 26, 0.95)",
                            border: "1px solid rgba(245, 158, 11, 0.3)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(245,158,11,0.1)",
                        }}>
                        {/* Icon */}
                        <div
                            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                            <FiZap className="text-white" size={18} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-semibold">
                                Install Vinayak Solar App
                            </p>
                            <p className="text-white/50 text-xs">
                                Quick access, offline support & instant quotes
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                onClick={triggerInstall}
                                className="btn-solar flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold"
                                aria-label="Install app">
                                <FiDownload size={14} />
                                Install
                            </button>
                            <button
                                onClick={dismissPwaInstall}
                                className="w-8 h-8 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Dismiss install prompt">
                                <FiX size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

