import { Link } from "react-router";
import { motion } from "motion/react";
import { FiCheckCircle, FiArrowRight, FiExternalLink, FiPhone } from "react-icons/fi";
import { MdSolarPower, MdVerified } from "react-icons/md";
import { BsLightningCharge, BsSun } from "react-icons/bs";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useTheme } from "../context/ThemeContext";

const schemeSteps = [
    {
        num: "01",
        title: "Register Online",
        desc: "Visit pmsuryaghar.gov.in and register with your Aadhaar + electricity consumer number",
        color: "#f59e0b",
    },
    {
        num: "02",
        title: "Choose Vendor",
        desc: "Select MNRE empaneled installer (like Vinayak Solar) from the official portal list",
        color: "#06b6d4",
    },
    {
        num: "03",
        title: "Get Installed",
        desc: "System installed + net-meter applied through your DISCOM (electricity board)",
        color: "#8b5cf6",
    },
    {
        num: "04",
        title: "Subsidy Credited",
        desc: "Central subsidy directly credited to your bank account within 30 days of commissioning",
        color: "#10b981",
    },
];

const subsidyTiers = [
    {
        size: "Upto 2 kW",
        subsidy: "₹30,000/kW",
        total: "₹60,000",
        free: "150–300 units/month",
        color: "#f59e0b",
        badge: "Most Popular",
    },
    {
        size: "2 – 3 kW",
        subsidy: "₹18,000/kW",
        total: "₹78,000",
        free: "300+ units/month",
        color: "#10b981",
        badge: "Best Value",
    },
    {
        size: "Above 3 kW",
        subsidy: "₹78,000 flat",
        total: "₹78,000",
        free: "Unlimited export",
        color: "#8b5cf6",
        badge: "Commercial+",
    },
];

const benefits = [
    {
        icon: BsLightningCharge,
        text: "Up to 300 units FREE electricity every month",
        color: "#f59e0b",
    },
    { icon: MdVerified, text: "Central government subsidy up to ₹78,000", color: "#10b981" },
    { icon: BsSun, text: "Earn money by selling surplus to the grid", color: "#06b6d4" },
    { icon: MdSolarPower, text: "Zero electricity bill for most households", color: "#8b5cf6" },
    { icon: FiCheckCircle, text: "Applicable across all residential consumers", color: "#ef4444" },
    { icon: MdVerified, text: "25-year panel performance guarantee", color: "#f97316" },
];

export function PMSuryaGharSection() {
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.60)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.40)" : "#64748b";
    const surface = isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)";
    const surfaceBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.09)";

    return (
        <section
            className="relative z-10 py-20 px-6 overflow-hidden"
            aria-label="PM Surya Ghar Muft Bijli Yojana">
            {/* BG glow */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: isDark
                        ? "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.08) 0%, transparent 65%)"
                        : "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 65%)",
                }}
            />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <AnimatedSection className="text-center mb-14">
                    {/* Government badge */}
                    <div
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-5 text-sm font-semibold"
                        style={{
                            background:
                                "linear-gradient(135deg, rgba(255,153,0,0.15), rgba(19,136,8,0.15))",
                            border: "1px solid rgba(255,153,0,0.35)",
                            color: isDark ? "#fbbf24" : "#b45309",
                        }}>
                        🇮🇳 Government of India Scheme
                    </div>

                    <h2
                        className="text-3xl md:text-5xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-orbitron)", color: txt }}>
                        PM Surya Ghar
                        <br />
                        <span
                            style={{
                                background: "linear-gradient(135deg, #FF9900, #13880A)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}>
                            Muft Bijli Yojana ☀️
                        </span>
                    </h2>
                    <p
                        className="text-lg max-w-3xl mx-auto leading-relaxed"
                        style={{ color: txtMuted }}>
                        India's landmark solar rooftop scheme — get{" "}
                        <strong style={{ color: "#f59e0b" }}>
                            FREE electricity up to 300 units/month
                        </strong>{" "}
                        and a direct subsidy of up to{" "}
                        <strong style={{ color: "#10b981" }}>₹78,000</strong> on your rooftop solar
                        installation.
                    </p>
                </AnimatedSection>

                {/* Benefits */}
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
                    {benefits.map((b, i) => (
                        <StaggerItem key={i}>
                            <div
                                className="flex items-center gap-3 p-4 rounded-2xl"
                                style={{ background: surface, border: `1px solid ${surfaceBdr}` }}>
                                <div
                                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                                    style={{ background: `${b.color}18`, color: b.color }}>
                                    <b.icon size={17} />
                                </div>
                                <p className="text-sm" style={{ color: txtMuted }}>
                                    {b.text}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Subsidy Tiers */}
                <AnimatedSection className="mb-14">
                    <h3
                        className="text-2xl font-bold text-center mb-8"
                        style={{ color: txt, fontFamily: "var(--font-space)" }}>
                        Subsidy Structure
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {subsidyTiers.map((tier, i) => (
                            <motion.div
                                key={tier.size}
                                className="rounded-2xl p-6 text-center relative overflow-hidden"
                                style={{
                                    background: isDark
                                        ? `linear-gradient(135deg, ${tier.color}10, ${tier.color}06)`
                                        : `linear-gradient(135deg, ${tier.color}08, ${tier.color}04)`,
                                    border: `1px solid ${tier.color}30`,
                                    boxShadow: `0 4px 30px ${tier.color}15`,
                                }}
                                whileHover={{ y: -4, boxShadow: `0 12px 50px ${tier.color}25` }}
                                transition={{ type: "spring", stiffness: 260, damping: 22 }}>
                                {/* Badge */}
                                <div
                                    className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-semibold"
                                    style={{ background: `${tier.color}25`, color: tier.color }}>
                                    {tier.badge}
                                </div>

                                <div className="text-3xl mb-3">
                                    {i === 0 ? "🏠" : i === 1 ? "🏘️" : "🏢"}
                                </div>

                                <h4
                                    className="font-bold text-lg mb-4"
                                    style={{ color: tier.color, fontFamily: "var(--font-space)" }}>
                                    {tier.size}
                                </h4>

                                <div className="space-y-3">
                                    <div>
                                        <div className="text-xs mb-0.5" style={{ color: txtFaint }}>
                                            Subsidy Rate
                                        </div>
                                        <div
                                            className="font-bold text-xl"
                                            style={{ color: tier.color }}>
                                            {tier.subsidy}
                                        </div>
                                    </div>
                                    <div
                                        className="rounded-xl py-2 px-3"
                                        style={{ background: `${tier.color}12` }}>
                                        <div className="text-xs mb-0.5" style={{ color: txtFaint }}>
                                            Max Subsidy Amount
                                        </div>
                                        <div className="font-bold text-lg" style={{ color: txt }}>
                                            {tier.total}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs mb-0.5" style={{ color: txtFaint }}>
                                            Free Electricity
                                        </div>
                                        <div
                                            className="font-semibold text-sm"
                                            style={{ color: "#10b981" }}>
                                            🔋 {tier.free}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* How to Apply */}
                <AnimatedSection className="mb-14">
                    <h3
                        className="text-2xl font-bold text-center mb-10"
                        style={{ color: txt, fontFamily: "var(--font-space)" }}>
                        How to Apply — Simple 4 Steps
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {schemeSteps.map((step, i) => (
                            <div key={step.num} className="relative">
                                {/* Connector line */}
                                {i < schemeSteps.length - 1 && (
                                    <div
                                        className="hidden lg:block absolute top-8 left-[calc(50%+24px)] right-[-50%] h-px"
                                        style={{
                                            background: `linear-gradient(90deg, ${step.color}50, transparent)`,
                                        }}
                                    />
                                )}
                                <div
                                    className="rounded-2xl p-5 text-center h-full"
                                    style={{
                                        background: surface,
                                        border: `1px solid ${step.color}20`,
                                    }}>
                                    <div
                                        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold"
                                        style={{
                                            background: `linear-gradient(135deg, ${step.color}22, ${step.color}10)`,
                                            border: `2px solid ${step.color}35`,
                                            color: step.color,
                                            fontFamily: "var(--font-orbitron)",
                                        }}>
                                        {step.num}
                                    </div>
                                    <h4 className="font-bold mb-2 text-sm" style={{ color: txt }}>
                                        {step.title}
                                    </h4>
                                    <p
                                        className="text-xs leading-relaxed"
                                        style={{ color: txtFaint }}>
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* CTA */}
                <AnimatedSection>
                    <div
                        className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
                        style={{
                            background: isDark
                                ? "linear-gradient(135deg, rgba(255,153,0,0.12), rgba(19,136,8,0.08))"
                                : "linear-gradient(135deg, rgba(255,153,0,0.09), rgba(19,136,8,0.06))",
                            border: "1px solid rgba(255,153,0,0.25)",
                        }}>
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                    "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.12), transparent 70%)",
                                pointerEvents: "none",
                            }}
                        />
                        <div className="relative z-10">
                            <div
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 text-sm font-semibold"
                                style={{
                                    background: "rgba(245,158,11,0.15)",
                                    border: "1px solid rgba(245,158,11,0.30)",
                                    color: "#f59e0b",
                                }}>
                                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                                We Are Empaneled Installer
                            </div>
                            <h3
                                className="text-2xl md:text-4xl font-bold mb-4"
                                style={{ color: txt, fontFamily: "var(--font-orbitron)" }}>
                                We Help You Get the{" "}
                                <span className="gradient-text-solar">Full Subsidy</span>
                            </h3>
                            <p
                                className="text-base mb-8 max-w-xl mx-auto"
                                style={{ color: txtMuted }}>
                                As an MNRE empaneled installer, we handle the complete PM Surya Ghar
                                application, DISCOM coordination and commissioning — you just enjoy
                                free electricity!
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="btn-solar inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-white font-semibold">
                                    <FiPhone size={17} /> Apply via Vinayak Solar
                                </Link>
                                <a
                                    href="https://pmsuryaghar.gov.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold border transition-colors"
                                    style={{
                                        borderColor: isDark
                                            ? "rgba(255,255,255,0.15)"
                                            : "rgba(0,0,0,0.15)",
                                        color: isDark ? "rgba(255,255,255,0.7)" : "#475569",
                                    }}>
                                    <FiExternalLink size={15} /> Official Portal
                                </a>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}

