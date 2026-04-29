import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { FiCheckCircle, FiArrowRight, FiPhone, FiShield } from "react-icons/fi";
import { MdElectricalServices } from "react-icons/md";
import { BsSun, BsCameraVideo, BsHouseDoor, BsBuilding } from "react-icons/bs";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";

const SOLAR_IMG =
    "https://images.unsplash.com/photo-1771479755134-9c1e3143c110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJvb2Z0b3AlMjBpbnN0YWxsYXRpb24lMjByZXNpZGVudGlhbHxlbnwxfHx8fDE3NzM4Mzc2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CCTV_IMG =
    "https://images.unsplash.com/photo-1771856184367-cf47c0097daf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDQ1RWJTIwc2VjdXJpdHklMjBjYW1lcmElMjBpbnN0YWxsYXRpb24lMjBidWlsZGluZ3xlbnwxfHx8fDE3NzM4Mzc2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BATTERY_IMG =
    "https://images.unsplash.com/photo-1662601680176-b797a4417c25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGJhdHRlcnklMjBzdG9yYWdlJTIwZW5lcmd5JTIwaW52ZXJ0ZXJ8ZW58MXx8fHwxNzczODM3Njc4fDA&ixlib=rb-4.1.0&q=80&w=1080";

type Tab = "solar" | "cctv" | "amc";

const solarPackages = [
    {
        name: "Basic Home",
        capacity: "1–2 kW",
        price: "₹50,000",
        priceNote: "After subsidy",
        color: "#f59e0b",
        icon: BsHouseDoor,
        badge: "",
        features: [
            "250–500 units/month generation",
            "Mono-PERC solar panels",
            "String inverter (Solis/Growatt)",
            "DC wiring & earthing",
            "Net metering assistance",
            "1 year installation warranty",
        ],
        ideal: "Ideal for: Small homes, 2–4 BHK apartments",
    },
    {
        name: "Standard Home",
        capacity: "3–5 kW",
        price: "₹1,20,000",
        priceNote: "After subsidy",
        color: "#06b6d4",
        icon: BsHouseDoor,
        badge: "Most Popular",
        features: [
            "750–1200 units/month generation",
            "Tier-1 Mono-PERC panels",
            "Hybrid inverter (Deye/Solis)",
            "DC & AC wiring + protection",
            "Net metering + subsidy",
            "5 year inverter warranty",
            "25 year panel warranty",
            "Remote monitoring app",
        ],
        ideal: "Ideal for: 4–6 BHK homes, small shops",
    },
    {
        name: "Premium / Commercial",
        capacity: "7–10 kW",
        price: "₹2,50,000",
        priceNote: "Customizable",
        color: "#8b5cf6",
        icon: BsBuilding,
        badge: "Best Value",
        features: [
            "1800–2500 units/month",
            "Bifacial mono-PERC panels",
            "Commercial-grade inverter",
            "Lithium battery option",
            "Structure design & mounting",
            "5 year full warranty",
            "Annual performance report",
            "Priority 24/7 support",
            "EMI options available",
        ],
        ideal: "Ideal for: Offices, factories, schools",
    },
    {
        name: "Enterprise",
        capacity: "10+ kW",
        price: "Custom Quote",
        priceNote: "Contact us",
        color: "#10b981",
        icon: BsBuilding,
        badge: "",
        features: [
            "Unlimited capacity design",
            "EPC (Turnkey) project",
            "Dedicated project manager",
            "SCADA monitoring system",
            "Government subsidy guidance",
            "Bank loan facilitation",
            "DISCOM liaisoning",
            "Commissioning & testing",
        ],
        ideal: "Ideal for: Large industries, hospitals, hotels",
    },
];

const cctvPackages = [
    {
        name: "Starter Home",
        cameras: "4 Cameras",
        price: "₹8,000",
        color: "#f59e0b",
        icon: BsHouseDoor,
        badge: "",
        features: [
            "4x 2MP HD cameras",
            "4-channel DVR (1TB HDD)",
            "Night vision up to 20m",
            "Mobile app access",
            "30 days recording",
            "Basic installation",
        ],
        ideal: "Ideal for: Apartments, small homes",
    },
    {
        name: "Home Security",
        cameras: "8 Cameras",
        price: "₹15,000",
        color: "#06b6d4",
        icon: BsHouseDoor,
        badge: "Recommended",
        features: [
            "8x 4MP IP cameras",
            "8-channel NVR (2TB HDD)",
            "Color night vision 30m",
            "Motion alert notifications",
            "Two-way audio (2 cameras)",
            "Remote live view",
            "60 days recording",
            "1 year onsite warranty",
        ],
        ideal: "Ideal for: 4–6 BHK homes, bungalows",
    },
    {
        name: "Business Pro",
        cameras: "16 Cameras",
        price: "₹25,000",
        color: "#8b5cf6",
        icon: BsBuilding,
        badge: "Best Seller",
        features: [
            "16x 4K resolution cameras",
            "16-ch NVR (4TB HDD)",
            "AI face detection",
            "License plate recognition",
            "Alarm integration",
            "Cloud backup option",
            "Professional cable management",
            "90 days recording",
            "2 year warranty",
        ],
        ideal: "Ideal for: Shops, offices, warehouses",
    },
    {
        name: "Enterprise",
        cameras: "32+ Cameras",
        price: "Custom",
        color: "#10b981",
        icon: BsBuilding,
        badge: "",
        features: [
            "Unlimited cameras",
            "Centralized monitoring room",
            "AI analytics dashboard",
            "Vandal-proof PTZ cameras",
            "Server-grade NVR",
            "UPS backup power",
            "Integration with access control",
            "Dedicated engineer",
        ],
        ideal: "Ideal for: Hospitals, schools, industries",
    },
];

const solarProcess = [
    {
        step: "01",
        title: "Free Site Survey",
        desc: "Our engineer visits your site to assess roof area, shading, and energy needs",
        icon: "🏠",
    },
    {
        step: "02",
        title: "Custom Design",
        desc: "We design an optimized solar system tailored to your roof layout and budget",
        icon: "📐",
    },
    {
        step: "03",
        title: "Financial Planning",
        desc: "Subsidy application, loan assistance, and transparent cost breakdown",
        icon: "💰",
    },
    {
        step: "04",
        title: "Installation",
        desc: "Certified electricians install the system in 1–2 days with minimal disruption",
        icon: "⚡",
    },
    {
        step: "05",
        title: "Commissioning",
        desc: "System testing, inverter setup, and net meter application with your DISCOM",
        icon: "🔌",
    },
    {
        step: "06",
        title: "Monitoring & AMC",
        desc: "24/7 remote monitoring, annual cleaning, and performance reports",
        icon: "📊",
    },
];

const amcFeatures = [
    {
        title: "Quarterly Panel Cleaning",
        desc: "Professional dust-free cleaning using purified water for maximum efficiency",
        icon: "🧹",
    },
    {
        title: "Inverter Health Check",
        desc: "Complete diagnostics and firmware updates for inverters and charge controllers",
        icon: "🔧",
    },
    {
        title: "Performance Report",
        desc: "Detailed monthly generation and savings report via our mobile app",
        icon: "📱",
    },
    {
        title: "Emergency Support",
        desc: "4-hour response time for any faults with dedicated technician visit",
        icon: "🚨",
    },
    {
        title: "CCTV Maintenance",
        desc: "Camera calibration, lens cleaning, and HDD health check for security systems",
        icon: "📷",
    },
    {
        title: "Electrical Safety Audit",
        desc: "Annual wiring inspection and earthing testing for complete safety",
        icon: "⚡",
    },
];

export default function Services() {
    const [activeTab, setActiveTab] = useState<Tab>("solar");

    return (
        <>
            {/* Page Header */}
            <section
                className="relative py-24 px-6 overflow-hidden"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(6,182,212,0.05) 100%)",
                }}
                aria-label="Services page header">
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.1), transparent 60%)",
                    }}
                />
                <div className="max-w-7xl mx-auto relative z-10">
                    <AnimatedSection>
                        <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                            <Link to="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-amber-400">Services</span>
                        </div>
                        <h1
                            className="text-4xl md:text-6xl font-bold text-white mb-5"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Our <span className="gradient-text-solar">Services</span>
                        </h1>
                        <p className="text-white/60 text-lg max-w-2xl">
                            Complete solar energy and security solutions for homes, businesses, and
                            industries across India.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Tab Navigation */}
            <section
                className="sticky top-16 z-40 px-6 py-4"
                style={{
                    background: "rgba(5,11,26,0.9)",
                    backdropFilter: "blur(20px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        {(
                            [
                                {
                                    id: "solar",
                                    label: "Solar Installation",
                                    icon: BsSun,
                                    color: "#f59e0b",
                                },
                                {
                                    id: "cctv",
                                    label: "CCTV & Security",
                                    icon: BsCameraVideo,
                                    color: "#06b6d4",
                                },
                                {
                                    id: "amc",
                                    label: "AMC & Maintenance",
                                    icon: MdElectricalServices,
                                    color: "#8b5cf6",
                                },
                            ] as const
                        ).map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all"
                                style={{
                                    background:
                                        activeTab === tab.id
                                            ? `${tab.color}20`
                                            : "rgba(255,255,255,0.04)",
                                    color:
                                        activeTab === tab.id ? tab.color : "rgba(255,255,255,0.5)",
                                    border:
                                        activeTab === tab.id
                                            ? `1px solid ${tab.color}40`
                                            : "1px solid rgba(255,255,255,0.06)",
                                }}
                                aria-selected={activeTab === tab.id}>
                                <tab.icon size={16} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tab Content */}
            <div className="relative z-10 py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <AnimatePresence mode="wait">
                        {/* ===== SOLAR TAB ===== */}
                        {activeTab === "solar" && (
                            <motion.div
                                key="solar"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}>
                                {/* Hero */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                                    <div>
                                        <div
                                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                            style={{
                                                background: "rgba(245,158,11,0.1)",
                                                border: "1px solid rgba(245,158,11,0.2)",
                                                color: "#f59e0b",
                                            }}>
                                            <BsSun /> Solar Energy Solutions
                                        </div>
                                        <h2
                                            className="text-3xl md:text-4xl font-bold text-white mb-4"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            Rooftop Solar{" "}
                                            <span className="gradient-text-solar">PV Systems</span>
                                        </h2>
                                        <p className="text-white/60 leading-relaxed mb-6">
                                            We design, supply, install, and commission grid-tied,
                                            off-grid, and hybrid solar power systems. Our
                                            MNRE-certified engineers ensure maximum generation and
                                            full subsidy benefits.
                                        </p>
                                        <div className="grid grid-cols-2 gap-3 mb-6">
                                            {[
                                                { label: "Government Subsidy", value: "Up to 40%" },
                                                { label: "Payback Period", value: "3–5 Years" },
                                                { label: "System Lifespan", value: "25+ Years" },
                                                { label: "Bill Savings", value: "Up to 90%" },
                                            ].map((item) => (
                                                <div
                                                    key={item.label}
                                                    className="glass rounded-xl p-3"
                                                    style={{
                                                        border: "1px solid rgba(245,158,11,0.1)",
                                                    }}>
                                                    <div className="gradient-text-solar text-lg font-bold font-tech">
                                                        {item.value}
                                                    </div>
                                                    <div className="text-white/45 text-xs">
                                                        {item.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <Link
                                            to="/contact"
                                            className="btn-solar inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm">
                                            <FiPhone size={16} /> Get Solar Quote{" "}
                                            <FiArrowRight size={14} />
                                        </Link>
                                    </div>
                                    <div
                                        className="relative rounded-3xl overflow-hidden"
                                        style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                                        <img
                                            src={SOLAR_IMG}
                                            alt="Solar farm installation"
                                            className="w-full h-80 object-cover"
                                            loading="lazy"
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background:
                                                    "linear-gradient(to top, rgba(5,11,26,0.5), transparent)",
                                            }}
                                        />
                                        <div
                                            className="absolute bottom-5 left-5 glass rounded-xl px-4 py-3"
                                            style={{ border: "1px solid rgba(245,158,11,0.2)" }}>
                                            <div className="gradient-text-solar font-bold text-xl font-tech">
                                                2 MW+
                                            </div>
                                            <div className="text-white/50 text-xs">
                                                Installed Capacity
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Packages */}
                                <div className="mb-20">
                                    <AnimatedSection className="text-center mb-10">
                                        <h3
                                            className="text-3xl font-bold text-white"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            Solar{" "}
                                            <span className="gradient-text-solar">Packages</span>
                                        </h3>
                                        <p className="text-white/50 mt-2">
                                            Choose the right package for your energy needs
                                        </p>
                                    </AnimatedSection>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                                        {solarPackages.map((pkg, i) => (
                                            <AnimatedSection key={i} delay={i * 0.1}>
                                                <div
                                                    className="glass rounded-2xl p-6 h-full relative group flex flex-col"
                                                    style={{ border: `1px solid ${pkg.color}20` }}>
                                                    {pkg.badge && (
                                                        <div
                                                            className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold"
                                                            style={{
                                                                background: `linear-gradient(135deg, ${pkg.color}, ${pkg.color}cc)`,
                                                                color: "white",
                                                            }}>
                                                            {pkg.badge}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div
                                                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                            style={{
                                                                background: `${pkg.color}20`,
                                                                color: pkg.color,
                                                            }}>
                                                            <pkg.icon size={18} />
                                                        </div>
                                                        <div>
                                                            <div className="text-white font-semibold text-sm">
                                                                {pkg.name}
                                                            </div>
                                                            <div className="text-white/40 text-xs">
                                                                {pkg.capacity}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-4">
                                                        <div
                                                            className="text-2xl font-bold font-tech"
                                                            style={{ color: pkg.color }}>
                                                            {pkg.price}
                                                        </div>
                                                        <div className="text-white/30 text-xs">
                                                            {pkg.priceNote}
                                                        </div>
                                                    </div>
                                                    <ul className="space-y-2 mb-4 flex-1">
                                                        {pkg.features.map((f) => (
                                                            <li
                                                                key={f}
                                                                className="flex items-start gap-2 text-xs text-white/60">
                                                                <FiCheckCircle
                                                                    size={12}
                                                                    style={{
                                                                        color: pkg.color,
                                                                        flexShrink: 0,
                                                                        marginTop: 2,
                                                                    }}
                                                                />
                                                                {f}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <div className="text-xs text-white/30 mb-4 italic">
                                                        {pkg.ideal}
                                                    </div>
                                                    <Link
                                                        to="/contact"
                                                        className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all mt-auto"
                                                        style={{
                                                            background: `${pkg.color}20`,
                                                            color: pkg.color,
                                                            border: `1px solid ${pkg.color}30`,
                                                        }}>
                                                        Get Quote <FiArrowRight size={12} />
                                                    </Link>
                                                </div>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                </div>

                                {/* Installation Process */}
                                <div>
                                    <AnimatedSection className="text-center mb-12">
                                        <h3
                                            className="text-3xl font-bold text-white"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            Installation{" "}
                                            <span className="gradient-text-solar">Process</span>
                                        </h3>
                                    </AnimatedSection>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {solarProcess.map((step, i) => (
                                            <AnimatedSection key={i} delay={i * 0.08}>
                                                <div
                                                    className="glass rounded-2xl p-6 group"
                                                    style={{
                                                        border: "1px solid rgba(255,255,255,0.07)",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                        ((
                                                            e.currentTarget as HTMLElement
                                                        ).style.borderColor =
                                                            "rgba(245,158,11,0.25)")
                                                    }
                                                    onMouseLeave={(e) =>
                                                        ((
                                                            e.currentTarget as HTMLElement
                                                        ).style.borderColor =
                                                            "rgba(255,255,255,0.07)")
                                                    }>
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <div className="text-2xl">{step.icon}</div>
                                                        <div className="gradient-text-solar font-tech text-sm font-bold">
                                                            {step.step}
                                                        </div>
                                                    </div>
                                                    <h4 className="text-white font-semibold mb-2">
                                                        {step.title}
                                                    </h4>
                                                    <p className="text-white/50 text-sm leading-relaxed">
                                                        {step.desc}
                                                    </p>
                                                </div>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* ===== CCTV TAB ===== */}
                        {activeTab === "cctv" && (
                            <motion.div
                                key="cctv"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}>
                                {/* Hero */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                                    <div>
                                        <div
                                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                            style={{
                                                background: "rgba(6,182,212,0.1)",
                                                border: "1px solid rgba(6,182,212,0.2)",
                                                color: "#06b6d4",
                                            }}>
                                            <BsCameraVideo /> CCTV & Security Systems
                                        </div>
                                        <h2
                                            className="text-3xl md:text-4xl font-bold text-white mb-4"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            Smart Surveillance{" "}
                                            <span className="gradient-text-security">
                                                Solutions
                                            </span>
                                        </h2>
                                        <p className="text-white/60 leading-relaxed mb-6">
                                            Advanced IP-based CCTV systems with AI analytics, cloud
                                            storage, and mobile monitoring. Protect your home or
                                            business with intelligent security 24/7.
                                        </p>
                                        <div className="grid grid-cols-2 gap-3 mb-6">
                                            {[
                                                { label: "Camera Resolution", value: "Up to 4K" },
                                                { label: "Night Vision", value: "Up to 50m" },
                                                { label: "Storage", value: "Up to 90 days" },
                                                { label: "Remote Access", value: "24/7 Mobile" },
                                            ].map((item) => (
                                                <div
                                                    key={item.label}
                                                    className="glass rounded-xl p-3"
                                                    style={{
                                                        border: "1px solid rgba(6,182,212,0.1)",
                                                    }}>
                                                    <div className="gradient-text-security text-lg font-bold font-tech">
                                                        {item.value}
                                                    </div>
                                                    <div className="text-white/45 text-xs">
                                                        {item.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <Link
                                            to="/contact"
                                            className="btn-security inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm">
                                            <FiShield size={16} /> Get CCTV Quote{" "}
                                            <FiArrowRight size={14} />
                                        </Link>
                                    </div>
                                    <div
                                        className="relative rounded-3xl overflow-hidden"
                                        style={{ border: "1px solid rgba(6,182,212,0.15)" }}>
                                        <img
                                            src={CCTV_IMG}
                                            alt="CCTV installation"
                                            className="w-full h-80 object-cover"
                                            loading="lazy"
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background:
                                                    "linear-gradient(to top, rgba(5,11,26,0.5), transparent)",
                                            }}
                                        />
                                        <div
                                            className="absolute bottom-5 left-5 glass rounded-xl px-4 py-3"
                                            style={{ border: "1px solid rgba(6,182,212,0.2)" }}>
                                            <div className="gradient-text-security font-bold text-xl font-tech">
                                                1000+
                                            </div>
                                            <div className="text-white/50 text-xs">
                                                Cameras Installed
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Packages */}
                                <div className="mb-12">
                                    <AnimatedSection className="text-center mb-10">
                                        <h3
                                            className="text-3xl font-bold text-white"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            CCTV{" "}
                                            <span className="gradient-text-security">Packages</span>
                                        </h3>
                                    </AnimatedSection>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                                        {cctvPackages.map((pkg, i) => (
                                            <AnimatedSection key={i} delay={i * 0.1}>
                                                <div
                                                    className="glass rounded-2xl p-6 h-full relative group flex flex-col"
                                                    style={{ border: `1px solid ${pkg.color}20` }}>
                                                    {pkg.badge && (
                                                        <div
                                                            className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold"
                                                            style={{
                                                                background: `linear-gradient(135deg, ${pkg.color}, ${pkg.color}cc)`,
                                                                color: "white",
                                                            }}>
                                                            {pkg.badge}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-3 mb-4">
                                                        <div
                                                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                            style={{
                                                                background: `${pkg.color}20`,
                                                                color: pkg.color,
                                                            }}>
                                                            <pkg.icon size={18} />
                                                        </div>
                                                        <div>
                                                            <div className="text-white font-semibold text-sm">
                                                                {pkg.name}
                                                            </div>
                                                            <div className="text-white/40 text-xs">
                                                                {pkg.cameras}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-4">
                                                        <div
                                                            className="text-2xl font-bold font-tech"
                                                            style={{ color: pkg.color }}>
                                                            {pkg.price}
                                                        </div>
                                                    </div>
                                                    <ul className="space-y-2 mb-4 flex-1">
                                                        {pkg.features.map((f) => (
                                                            <li
                                                                key={f}
                                                                className="flex items-start gap-2 text-xs text-white/60">
                                                                <FiCheckCircle
                                                                    size={12}
                                                                    style={{
                                                                        color: pkg.color,
                                                                        flexShrink: 0,
                                                                        marginTop: 2,
                                                                    }}
                                                                />
                                                                {f}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <div className="text-xs text-white/30 mb-4 italic">
                                                        {pkg.ideal}
                                                    </div>
                                                    <Link
                                                        to="/contact"
                                                        className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold mt-auto"
                                                        style={{
                                                            background: `${pkg.color}20`,
                                                            color: pkg.color,
                                                            border: `1px solid ${pkg.color}30`,
                                                        }}>
                                                        Get Quote <FiArrowRight size={12} />
                                                    </Link>
                                                </div>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* ===== AMC TAB ===== */}
                        {activeTab === "amc" && (
                            <motion.div
                                key="amc"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                                    <div>
                                        <div
                                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                            style={{
                                                background: "rgba(139,92,246,0.1)",
                                                border: "1px solid rgba(139,92,246,0.2)",
                                                color: "#8b5cf6",
                                            }}>
                                            <MdElectricalServices /> Maintenance Services
                                        </div>
                                        <h2
                                            className="text-3xl md:text-4xl font-bold text-white mb-4"
                                            style={{ fontFamily: "var(--font-orbitron)" }}>
                                            Annual Maintenance{" "}
                                            <span
                                                style={{
                                                    background:
                                                        "linear-gradient(135deg, #8b5cf6, #a78bfa)",
                                                    WebkitBackgroundClip: "text",
                                                    WebkitTextFillColor: "transparent",
                                                    backgroundClip: "text",
                                                }}>
                                                Contracts
                                            </span>
                                        </h2>
                                        <p className="text-white/60 leading-relaxed mb-6">
                                            Protect your investment with our comprehensive AMC
                                            plans. Regular maintenance ensures peak performance,
                                            extended lifespan, and maximum returns from your solar
                                            and security systems.
                                        </p>
                                        <div
                                            className="glass rounded-2xl p-5 mb-6"
                                            style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
                                            <div className="text-white font-semibold mb-3">
                                                AMC Plans Starting from
                                            </div>
                                            <div
                                                className="text-3xl font-bold font-tech"
                                                style={{ color: "#8b5cf6" }}>
                                                ₹2,500/year
                                            </div>
                                            <div className="text-white/40 text-xs mt-1">
                                                For solar systems up to 3 kW
                                            </div>
                                        </div>
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white"
                                            style={{
                                                background:
                                                    "linear-gradient(135deg, #8b5cf6, #a78bfa)",
                                            }}>
                                            Enquire About AMC <FiArrowRight size={14} />
                                        </Link>
                                    </div>
                                    <div
                                        className="relative rounded-3xl overflow-hidden"
                                        style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
                                        <img
                                            src={BATTERY_IMG}
                                            alt="Solar battery and maintenance"
                                            className="w-full h-80 object-cover"
                                            loading="lazy"
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background:
                                                    "linear-gradient(to top, rgba(5,11,26,0.5), transparent)",
                                            }}
                                        />
                                    </div>
                                </div>

                                <AnimatedSection className="text-center mb-10">
                                    <h3
                                        className="text-3xl font-bold text-white"
                                        style={{ fontFamily: "var(--font-orbitron)" }}>
                                        What's{" "}
                                        <span
                                            style={{
                                                background:
                                                    "linear-gradient(135deg, #8b5cf6, #a78bfa)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                backgroundClip: "text",
                                            }}>
                                            Included
                                        </span>
                                    </h3>
                                </AnimatedSection>

                                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {amcFeatures.map((f, i) => (
                                        <StaggerItem key={i}>
                                            <div
                                                className="glass rounded-2xl p-6"
                                                style={{
                                                    border: "1px solid rgba(139,92,246,0.12)",
                                                }}>
                                                <div className="text-3xl mb-3">{f.icon}</div>
                                                <h4 className="text-white font-semibold mb-2">
                                                    {f.title}
                                                </h4>
                                                <p className="text-white/50 text-sm leading-relaxed">
                                                    {f.desc}
                                                </p>
                                            </div>
                                        </StaggerItem>
                                    ))}
                                </StaggerContainer>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* CTA */}
            <section className="py-16 px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <div
                        className="glass-strong rounded-3xl p-10"
                        style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                        <h3
                            className="text-2xl md:text-3xl font-bold text-white mb-4"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Ready to Get <span className="gradient-text-solar">Started?</span>
                        </h3>
                        <p className="text-white/55 mb-6">
                            Call us for a free consultation or fill out our inquiry form
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="tel:+919876543210"
                                className="btn-solar flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-semibold text-sm">
                                <FiPhone size={16} /> +91 98765 43210
                            </a>
                            <Link
                                to="/contact"
                                className="btn-outline-solar flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm">
                                Send Enquiry <FiArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

