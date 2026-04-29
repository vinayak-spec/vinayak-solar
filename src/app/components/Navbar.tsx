import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { FiSun, FiMoon, FiMenu, FiX, FiPhone } from "react-icons/fi";
import { VSSLogo } from "./VSSLogo";
import { useTheme } from "../context/ThemeContext";
import { useApp } from "../context/AppContext";

const navLinks = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/projects", label: "Projects" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
];

export function Navbar() {
    const { isDark, toggleTheme } = useTheme();
    const { mobileMenuOpen, setMobileMenuOpen, scrolled } = useApp();
    const location = useLocation();

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname, setMobileMenuOpen]);

    const isActive = (path: string) => {
        if (path === "/") return location.pathname === "/";
        return location.pathname.startsWith(path);
    };

    // ── Theme-aware color tokens ───────────────────────────────────
    const navText = isDark ? "rgba(255,255,255,0.75)" : "#334155";
    const navTextHov = isDark ? "#ffffff" : "#0f172a";
    const iconBtn = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)";
    const iconBtnBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.10)";
    const iconColor = isDark ? "rgba(255,255,255,0.6)" : "#475569";
    const drawerBg = isDark ? "rgba(5,11,26,0.98)" : "rgba(238,242,255,0.98)";
    const drawerBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.10)";
    const drawerDivider = isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.08)";
    const navBg = scrolled
        ? isDark
            ? "rgba(3,7,26,0.92)"
            : "rgba(238,242,255,0.94)"
        : isDark
          ? "rgba(3,7,26,0.25)"
          : "rgba(238,242,255,0.6)";
    const navBorder = scrolled
        ? isDark
            ? "rgba(255,255,255,0.09)"
            : "rgba(0,0,0,0.08)"
        : isDark
          ? "rgba(255,255,255,0.04)"
          : "rgba(0,0,0,0.04)";
    const navShadow = scrolled
        ? isDark
            ? "0 4px 40px rgba(0,0,0,0.45)"
            : "0 4px 30px rgba(0,0,0,0.08)"
        : "none";

    return (
        <>
            {/* ── Main Navbar ── */}
            <motion.nav
                aria-label="Main navigation"
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
                style={{
                    background: navBg,
                    backdropFilter: "blur(28px) saturate(180%)",
                    WebkitBackdropFilter: "blur(28px) saturate(180%)",
                    borderBottom: `1px solid ${navBorder}`,
                    boxShadow: navShadow,
                }}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center gap-3 group"
                            aria-label="Vinayak Solar System home">
                            <VSSLogo height={36} maxWidth={140} />
                            <div className="hidden sm:block leading-tight">
                                <div
                                    className="font-tech text-sm md:text-base group-hover:opacity-90 transition-opacity"
                                    style={{
                                        fontFamily: "var(--font-orbitron)",
                                        fontWeight: 700,
                                        letterSpacing: "0.02em",
                                        color: isDark ? "#fff" : "#0f172a",
                                    }}>
                                    VINAYAK <span className="gradient-text-solar">SOLAR</span>
                                </div>
                                <div
                                    style={{
                                        fontSize: "10px",
                                        color: isDark ? "rgba(255,255,255,0.4)" : "#94a3b8",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                    }}>
                                    System & Security
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav
                            className="hidden md:flex items-center gap-1"
                            aria-label="Desktop navigation">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="relative px-4 py-2 text-sm font-medium transition-all rounded-lg"
                                    style={{ color: isActive(link.path) ? "#f59e0b" : navText }}
                                    onMouseEnter={(e) => {
                                        if (!isActive(link.path))
                                            (e.currentTarget as HTMLElement).style.color =
                                                navTextHov;
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive(link.path))
                                            (e.currentTarget as HTMLElement).style.color = navText;
                                    }}
                                    aria-current={isActive(link.path) ? "page" : undefined}>
                                    {link.label}
                                    {isActive(link.path) && (
                                        <motion.div
                                            layoutId="nav-indicator"
                                            className="absolute bottom-0 left-1/2 w-1 h-1 rounded-full"
                                            style={{
                                                background: "#f59e0b",
                                                transform: "translateX(-50%)",
                                            }}
                                        />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center gap-2 md:gap-3">
                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
                                style={{
                                    background: iconBtn,
                                    border: `1px solid ${iconBtnBdr}`,
                                    color: iconColor,
                                }}
                                aria-label={
                                    isDark ? "Switch to light mode" : "Switch to dark mode"
                                }>
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={isDark ? "moon" : "sun"}
                                        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                        transition={{ duration: 0.2 }}>
                                        {isDark ? (
                                            <FiMoon size={16} />
                                        ) : (
                                            <FiSun size={16} style={{ color: "#f59e0b" }} />
                                        )}
                                    </motion.span>
                                </AnimatePresence>
                            </button>

                            {/* CTA Button – Desktop */}
                            <a
                                href="tel:+919876543210"
                                className="hidden md:flex btn-solar items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
                                aria-label="Call us now">
                                <FiPhone size={14} />
                                <span>Get Free Quote</span>
                            </a>

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
                                style={{
                                    background: iconBtn,
                                    border: `1px solid ${iconBtnBdr}`,
                                    color: iconColor,
                                }}
                                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                                aria-expanded={mobileMenuOpen}>
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={mobileMenuOpen ? "close" : "open"}
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.15 }}>
                                        {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
                                    </motion.span>
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* ── Mobile Menu ── */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 z-40 mobile-menu-overlay"
                            style={{
                                background: isDark ? "rgba(3,7,26,0.7)" : "rgba(15,23,42,0.4)",
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            aria-hidden="true"
                        />

                        {/* Drawer */}
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 z-40 w-72 flex flex-col"
                            style={{
                                background: drawerBg,
                                backdropFilter: "blur(30px)",
                                borderLeft: `1px solid ${drawerBdr}`,
                            }}
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 35 }}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Mobile navigation menu">
                            {/* Header */}
                            <div
                                className="flex items-center justify-between p-6"
                                style={{ borderBottom: `1px solid ${drawerDivider}` }}>
                                <div className="flex items-center gap-3">
                                    <VSSLogo height={32} maxWidth={120} />
                                    <span
                                        className="font-semibold text-sm"
                                        style={{ color: isDark ? "#fff" : "#0f172a" }}>
                                        VSS Menu
                                    </span>
                                </div>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
                                    style={{
                                        color: isDark ? "rgba(255,255,255,0.5)" : "#64748b",
                                        background: iconBtn,
                                    }}
                                    aria-label="Close menu">
                                    <FiX size={18} />
                                </button>
                            </div>

                            {/* Links */}
                            <nav
                                className="flex-1 px-4 py-6 space-y-1"
                                aria-label="Mobile navigation">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.path}
                                        initial={{ x: 30, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.06, duration: 0.3 }}>
                                        <Link
                                            to={link.path}
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
                                            style={{
                                                color: isActive(link.path) ? "#f59e0b" : navText,
                                                background: isActive(link.path)
                                                    ? "rgba(245,158,11,0.1)"
                                                    : "transparent",
                                                border: isActive(link.path)
                                                    ? "1px solid rgba(245,158,11,0.2)"
                                                    : `1px solid transparent`,
                                            }}
                                            aria-current={isActive(link.path) ? "page" : undefined}>
                                            {link.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* CTA */}
                            <div
                                className="p-6 space-y-3"
                                style={{ borderTop: `1px solid ${drawerDivider}` }}>
                                <a
                                    href="tel:+919876543210"
                                    className="btn-solar flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white">
                                    <FiPhone size={16} />
                                    +91 98765 43210
                                </a>
                                <p
                                    className="text-center text-xs"
                                    style={{ color: isDark ? "rgba(255,255,255,0.3)" : "#94a3b8" }}>
                                    Free consultation available
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
