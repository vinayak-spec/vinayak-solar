import { motion } from "motion/react";
import { Link } from "react-router";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { MdVerified } from "react-icons/md";
import { AnimatedSection } from "./AnimatedSection";
import { useTheme } from "../context/ThemeContext";

const HOUSE_IMG =
    "https://images.unsplash.com/photo-1720610784599-18c02b1cc9ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const trustPoints = [
    {
        emoji: "🤝",
        title: "Brand You Can Trust",
        desc: "Unlock Clean Energy Savings: Go Solar with Vinayak Solar's best-in-market solutions",
        color: "#f59e0b",
    },
    {
        emoji: "☀️",
        title: "Customised Solar Solutions",
        desc: "Vinayak Solar offers completely tailored solutions for your home. Your Home, Your Solar.",
        color: "#10b981",
    },
    {
        emoji: "🛡️",
        title: "Product Warranty & Service",
        desc: "Enjoy complete peace of mind with 5-Year System Warranty and FREE Annual Maintenance.",
        color: "#8b5cf6",
    },
];

const bigStats = [
    { value: "500+", label: "Residential Homes Solarized", color: "#f59e0b" },
    { value: "5+", label: "Presence in Cities, Madhya Pradesh", color: "#06b6d4" },
];

export function GoingSolarHome() {
    const { isDark } = useTheme();

    const bg = isDark ? "rgba(255,255,255,0.025)" : "rgba(248,250,252,1)";
    const bdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.09)";
    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.60)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.40)" : "#64748b";
    const divider = isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.08)";

    return (
        <section
            className="relative z-10 py-20 px-6 overflow-hidden"
            aria-label="Going solar for home">
            <div className="max-w-7xl mx-auto">
                <div
                    className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
                    style={{ border: `1px solid ${bdr}`, background: bg }}>
                    {/* LEFT — House photo */}
                    <AnimatedSection direction="left" className="relative min-h-64 lg:min-h-auto">
                        <img
                            src={HOUSE_IMG}
                            alt="Modern home with rooftop solar panels"
                            className="w-full h-full object-cover"
                            style={{ minHeight: 320 }}
                            loading="lazy"
                        />
                        {/* subtle gradient overlay */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: isDark
                                    ? "linear-gradient(to right, transparent 60%, rgba(3,7,26,0.7) 100%)"
                                    : "linear-gradient(to right, transparent 60%, rgba(248,250,252,0.6) 100%)",
                            }}
                        />
                        {/* Floating badge */}
                        <motion.div
                            className="absolute bottom-6 left-6 px-4 py-2 rounded-2xl"
                            style={{
                                background: "rgba(245,158,11,0.92)",
                                backdropFilter: "blur(12px)",
                                boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}>
                            <span className="text-white font-bold text-sm flex items-center gap-2">
                                <MdVerified size={15} /> MNRE Certified Installer
                            </span>
                        </motion.div>
                    </AnimatedSection>

                    {/* RIGHT — Content */}
                    <AnimatedSection
                        direction="right"
                        className="p-8 md:p-12 flex flex-col justify-center">
                        {/* Headline */}
                        <h2
                            className="text-2xl md:text-3xl font-bold mb-7 leading-snug"
                            style={{ color: txt, fontFamily: "var(--font-space)" }}>
                            Going{" "}
                            <span style={{ color: "#f59e0b", fontWeight: 800 }}>
                                Solar For Home
                            </span>{" "}
                            is easy with Vinayak Solar
                        </h2>

                        {/* Trust points */}
                        <div className="space-y-5 mb-8">
                            {trustPoints.map((pt, i) => (
                                <motion.div
                                    key={pt.title}
                                    className="flex items-start gap-4"
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.12 + 0.2 }}>
                                    <div
                                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl"
                                        style={{
                                            background: `${pt.color}15`,
                                            border: `1px solid ${pt.color}28`,
                                        }}>
                                        {pt.emoji}
                                    </div>
                                    <div>
                                        <h4
                                            className="font-bold text-sm mb-1"
                                            style={{ color: pt.color }}>
                                            {pt.title}
                                        </h4>
                                        <p
                                            className="text-sm leading-relaxed"
                                            style={{ color: txtFaint }}>
                                            {pt.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Divider */}
                        <div className="h-px mb-7" style={{ background: divider }} />

                        {/* Big stats */}
                        <div className="flex flex-wrap gap-8 mb-8">
                            {bigStats.map((s, i) => (
                                <motion.div
                                    key={s.label}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: i * 0.15 + 0.4,
                                        type: "spring",
                                        stiffness: 200,
                                    }}>
                                    <div
                                        className="font-bold"
                                        style={{
                                            fontSize: "clamp(2rem, 4vw, 2.5rem)",
                                            fontFamily: "var(--font-orbitron)",
                                            color: s.color,
                                            lineHeight: 1,
                                        }}>
                                        {s.value}
                                    </div>
                                    <div
                                        className="text-xs mt-1 max-w-35 leading-snug"
                                        style={{ color: txtMuted }}>
                                        {s.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-3">
                            <Link
                                to="/contact"
                                className="btn-solar inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm">
                                <FiPhone size={15} /> Get Free Quote
                            </Link>
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all"
                                style={{
                                    border: `1px solid ${bdr}`,
                                    color: isDark ? "rgba(255,255,255,0.65)" : "#475569",
                                }}>
                                Explore Services <FiArrowRight size={14} />
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}

