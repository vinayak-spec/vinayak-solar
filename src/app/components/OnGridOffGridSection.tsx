import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiCheckCircle, FiXCircle, FiArrowRight } from "react-icons/fi";
import { MdSolarPower } from "react-icons/md";
import { BsLightningCharge, BsBatteryFull } from "react-icons/bs";
import { Link } from "react-router";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useTheme } from "../context/ThemeContext";

const onGridFeatures = [
    { text: "Connected to electricity grid (DISCOM)", yes: true },
    { text: "Net metering — sell surplus to grid", yes: true },
    { text: "PM Surya Ghar subsidy eligible", yes: true },
    { text: "Lower installation cost (no battery)", yes: true },
    { text: "Works during power cut", yes: false },
    { text: "Battery backup storage", yes: false },
    { text: "Ideal for urban areas with stable grid", yes: true },
    { text: "ROI in 3–5 years", yes: true },
];

const offGridFeatures = [
    { text: "Works independently — no grid needed", yes: true },
    { text: "Battery backup for power cuts", yes: true },
    { text: "Ideal for rural / remote areas", yes: true },
    { text: "Electricity available 24/7", yes: true },
    { text: "Net metering with DISCOM", yes: false },
    { text: "PM Surya Ghar subsidy applicable", yes: false },
    { text: "Higher cost (batteries included)", yes: false },
    { text: "ROI in 5–7 years", yes: true },
];

const onGridPackages = [
    { kw: "1 kW", price: "₹55,000", saving: "₹700–800/mo", ideal: "Small Home" },
    { kw: "2 kW", price: "₹1,10,000", saving: "₹1,400–1,600/mo", ideal: "Medium Home" },
    { kw: "3 kW", price: "₹1,65,000", saving: "₹2,100–2,500/mo", ideal: "Large Home" },
    { kw: "5 kW", price: "₹2,50,000", saving: "₹3,500–4,500/mo", ideal: "Commercial" },
];

const offGridPackages = [
    { kw: "1 kW", price: "₹90,000", backup: "4–6 hrs", ideal: "Pumps / Lights" },
    { kw: "2 kW", price: "₹1,60,000", backup: "6–8 hrs", ideal: "Home Essentials" },
    { kw: "3 kW", price: "₹2,40,000", backup: "8–10 hrs", ideal: "Full Home" },
    { kw: "5 kW", price: "₹3,80,000", backup: "12+ hrs", ideal: "Farm / Business" },
];

export function OnGridOffGridSection() {
    const [active, setActive] = useState<"on" | "off">("on");
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.60)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.40)" : "#64748b";
    const surface = isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)";
    const surfaceBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.09)";
    const tabBg = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)";

    const isOn = active === "on";
    const accentColor = isOn ? "#f59e0b" : "#06b6d4";
    const packages = isOn ? onGridPackages : offGridPackages;
    const features = isOn ? onGridFeatures : offGridFeatures;

    return (
        <section
            className="relative z-10 py-20 px-6 overflow-hidden"
            aria-label="On-Grid and Off-Grid solar systems">
            {/* bg decoration */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: isOn
                        ? "radial-gradient(ellipse at 80% 50%, rgba(245,158,11,0.06), transparent 60%)"
                        : "radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.06), transparent 60%)",
                    transition: "background 0.8s ease",
                }}
            />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <AnimatedSection className="text-center mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm"
                        style={{
                            background: "rgba(245,158,11,0.10)",
                            border: "1px solid rgba(245,158,11,0.22)",
                            color: "#f59e0b",
                        }}>
                        <MdSolarPower size={15} /> Solar System Types
                    </div>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-orbitron)", color: txt }}>
                        On-Grid vs <span className="gradient-text-security">Off-Grid</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: txtMuted }}>
                        Choose the right system based on your power needs, location, and budget
                    </p>
                </AnimatedSection>

                {/* Toggle Tabs */}
                <div className="flex justify-center mb-10">
                    <div
                        className="flex rounded-2xl p-1 gap-1"
                        style={{ background: tabBg, border: `1px solid ${surfaceBdr}` }}>
                        {(["on", "off"] as const).map((tab) => (
                            <motion.button
                                key={tab}
                                onClick={() => setActive(tab)}
                                className="px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all"
                                style={{
                                    background:
                                        active === tab
                                            ? tab === "on"
                                                ? "linear-gradient(135deg, #f59e0b, #f97316)"
                                                : "linear-gradient(135deg, #06b6d4, #3b82f6)"
                                            : "transparent",
                                    color:
                                        active === tab
                                            ? "#fff"
                                            : isDark
                                              ? "rgba(255,255,255,0.5)"
                                              : "#64748b",
                                    boxShadow:
                                        active === tab
                                            ? tab === "on"
                                                ? "0 4px 20px rgba(245,158,11,0.35)"
                                                : "0 4px 20px rgba(6,182,212,0.35)"
                                            : "none",
                                }}
                                whileTap={{ scale: 0.97 }}>
                                {tab === "on" ? (
                                    <BsLightningCharge size={15} />
                                ) : (
                                    <BsBatteryFull size={15} />
                                )}
                                {tab === "on" ? "On-Grid System" : "Off-Grid System"}
                            </motion.button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}>
                        {/* Content Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
                            {/* Left: Features */}
                            <div>
                                <div
                                    className="rounded-3xl p-7"
                                    style={{
                                        background: surface,
                                        border: `1px solid ${accentColor}20`,
                                        boxShadow: `0 8px 40px ${accentColor}12`,
                                    }}>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                                            style={{
                                                background: isOn
                                                    ? "linear-gradient(135deg, #f59e0b, #f97316)"
                                                    : "linear-gradient(135deg, #06b6d4, #3b82f6)",
                                            }}>
                                            {isOn ? (
                                                <BsLightningCharge
                                                    size={20}
                                                    className="text-white"
                                                />
                                            ) : (
                                                <BsBatteryFull size={20} className="text-white" />
                                            )}
                                        </div>
                                        <div>
                                            <h3
                                                className="font-bold text-xl"
                                                style={{
                                                    color: txt,
                                                    fontFamily: "var(--font-space)",
                                                }}>
                                                {isOn
                                                    ? "On-Grid Solar System"
                                                    : "Off-Grid Solar System"}
                                            </h3>
                                            <p className="text-xs" style={{ color: txtFaint }}>
                                                {isOn
                                                    ? "Grid-connected · Net metering · Subsidy eligible"
                                                    : "Battery-backed · Independent · Rural-ready"}
                                            </p>
                                        </div>
                                    </div>

                                    <ul className="space-y-3">
                                        {features.map((f, i) => (
                                            <li
                                                key={i}
                                                className="flex items-center gap-3 text-sm"
                                                style={{
                                                    color: f.yes
                                                        ? txtMuted
                                                        : isDark
                                                          ? "rgba(255,255,255,0.25)"
                                                          : "#94a3b8",
                                                }}>
                                                {f.yes ? (
                                                    <FiCheckCircle
                                                        size={15}
                                                        style={{
                                                            color: accentColor,
                                                            flexShrink: 0,
                                                        }}
                                                    />
                                                ) : (
                                                    <FiXCircle
                                                        size={15}
                                                        style={{
                                                            color: isDark
                                                                ? "rgba(255,255,255,0.2)"
                                                                : "#cbd5e1",
                                                            flexShrink: 0,
                                                        }}
                                                    />
                                                )}
                                                {f.text}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Key insight box */}
                                    <div
                                        className="mt-6 p-4 rounded-xl text-sm"
                                        style={{
                                            background: `${accentColor}12`,
                                            border: `1px solid ${accentColor}25`,
                                        }}>
                                        {isOn ? (
                                            <p style={{ color: txtMuted }}>
                                                ✅{" "}
                                                <strong style={{ color: accentColor }}>
                                                    Recommended
                                                </strong>{" "}
                                                for urban/semi-urban areas with good grid supply.
                                                Best ROI with PM Surya Ghar subsidy.
                                            </p>
                                        ) : (
                                            <p style={{ color: txtMuted }}>
                                                ✅{" "}
                                                <strong style={{ color: accentColor }}>
                                                    Recommended
                                                </strong>{" "}
                                                for farms, rural homes, and areas with frequent
                                                power cuts where grid is unreliable.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Packages */}
                            <div>
                                <h3
                                    className="font-bold text-lg mb-5"
                                    style={{ color: txt, fontFamily: "var(--font-space)" }}>
                                    {isOn ? "On-Grid Packages" : "Off-Grid Packages"}
                                </h3>
                                <StaggerContainer className="space-y-3">
                                    {packages.map((pkg, i) => (
                                        <StaggerItem key={i}>
                                            <div
                                                className="flex items-center gap-4 p-4 rounded-2xl"
                                                style={{
                                                    background: surface,
                                                    border: `1px solid ${surfaceBdr}`,
                                                }}>
                                                {/* kW badge */}
                                                <div
                                                    className="w-14 h-14 rounded-xl flex flex-col items-center justify-center shrink-0"
                                                    style={{
                                                        background: `${accentColor}15`,
                                                        border: `1px solid ${accentColor}30`,
                                                    }}>
                                                    <span
                                                        className="font-bold text-sm"
                                                        style={{
                                                            color: accentColor,
                                                            fontFamily: "var(--font-orbitron)",
                                                        }}>
                                                        {pkg.kw}
                                                    </span>
                                                </div>

                                                {/* Details */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span
                                                            className="font-bold text-base"
                                                            style={{ color: accentColor }}>
                                                            {pkg.price}
                                                        </span>
                                                        <span
                                                            className="text-xs px-2 py-0.5 rounded-full"
                                                            style={{
                                                                background: `${accentColor}15`,
                                                                color: accentColor,
                                                            }}>
                                                            {pkg.ideal}
                                                        </span>
                                                    </div>
                                                    {"saving" in pkg && (
                                                        <div
                                                            className="text-xs"
                                                            style={{ color: txtFaint }}>
                                                            💰 Monthly saving:{" "}
                                                            <span
                                                                style={{
                                                                    color: "#10b981",
                                                                    fontWeight: 600,
                                                                }}>
                                                                {
                                                                    (
                                                                        pkg as (typeof onGridPackages)[0]
                                                                    ).saving
                                                                }
                                                            </span>
                                                        </div>
                                                    )}
                                                    {"backup" in pkg && (
                                                        <div
                                                            className="text-xs"
                                                            style={{ color: txtFaint }}>
                                                            🔋 Battery backup:{" "}
                                                            <span
                                                                style={{
                                                                    color: "#06b6d4",
                                                                    fontWeight: 600,
                                                                }}>
                                                                {
                                                                    (
                                                                        pkg as (typeof offGridPackages)[0]
                                                                    ).backup
                                                                }
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Get quote */}
                                                <Link
                                                    to="/contact"
                                                    className="shrink-0 flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
                                                    style={{
                                                        background: `${accentColor}18`,
                                                        color: accentColor,
                                                        border: `1px solid ${accentColor}28`,
                                                    }}>
                                                    Quote <FiArrowRight size={11} />
                                                </Link>
                                            </div>
                                        </StaggerItem>
                                    ))}
                                </StaggerContainer>

                                {isOn && (
                                    <div
                                        className="mt-4 flex items-center gap-2 text-xs p-3 rounded-xl"
                                        style={{
                                            background: "rgba(16,185,129,0.1)",
                                            border: "1px solid rgba(16,185,129,0.2)",
                                        }}>
                                        <span className="text-green-400 shrink-0">🏛️</span>
                                        <span style={{ color: txtMuted }}>
                                            <span className="font-semibold text-green-400">
                                                PM Surya Ghar subsidy
                                            </span>{" "}
                                            of up to ₹78,000 deductible from the above prices for
                                            residential customers
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="text-center">
                            <Link
                                to="/contact"
                                className="btn-solar inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold">
                                <MdSolarPower size={18} />
                                Get Free {isOn ? "On-Grid" : "Off-Grid"} Consultation
                                <FiArrowRight size={16} />
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}

