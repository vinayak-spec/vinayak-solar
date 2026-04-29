import { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { FiArrowRight, FiCheckCircle, FiPhone, FiStar, FiAward, FiShield } from "react-icons/fi";
import { MdSolarPower, MdSecurity, MdElectricalServices, MdVerified } from "react-icons/md";
import { BsSun, BsCameraVideo, BsShieldCheck, BsLightningCharge } from "react-icons/bs";
import { HiOutlineSupport } from "react-icons/hi";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { StatsCounter } from "../components/StatsCounter";
import { SolarCalculator } from "../components/SolarCalculator";
import { PMSuryaGharSection } from "../components/PMSuryaGharSection";
import { OnGridOffGridSection } from "../components/OnGridOffGridSection";
import { CustomerGallery } from "../components/CustomerGallery";
import { WhySolarChooseSection } from "../components/WhySolarScroll";
import { ServicesOffered } from "../components/ServicesOffered";
import { GoingSolarHome } from "../components/GoingSolarHome";
import { WhyGoSolar } from "../components/WhyGoSolar";
import { useTheme } from "../context/ThemeContext";

// ── Green energy field & technology images ──────────────────────
const HERO_BG =
    "https://images.unsplash.com/photo-1463173904305-ba479d2123b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";
const GREEN_IMG =
    "https://images.unsplash.com/photo-1686130841435-2dc0312afa1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const stats = [
    {
        value: 500,
        suffix: "+",
        label: "Projects Completed",
        sublabel: "Residential & Commercial",
        icon: <MdSolarPower />,
        color: "#f59e0b",
    },
    {
        value: 2,
        suffix: "MW+",
        label: "Solar Installed",
        sublabel: "Clean energy generated",
        icon: <BsLightningCharge />,
        color: "#06b6d4",
    },
    {
        value: 1200,
        suffix: "+",
        label: "Happy Clients",
        sublabel: "Across 5 cities",
        icon: <FiStar />,
        color: "#8b5cf6",
    },
    {
        value: 8,
        suffix: " Yrs",
        label: "Experience",
        sublabel: "Trusted since 2016",
        icon: <FiAward />,
        color: "#10b981",
    },
];

const services = [
    {
        icon: BsSun,
        title: "Solar Panel Installation",
        desc: "Rooftop and ground-mount solar PV systems for homes and businesses. Save up to 90% on electricity bills with premium panels.",
        color: "#f59e0b",
        gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(249,115,22,0.1))",
        link: "/services",
        features: ["Grid-tied & Off-grid", "Subsidy assistance", "5-year warranty"],
    },
    {
        icon: BsCameraVideo,
        title: "CCTV & Surveillance",
        desc: "Advanced IP camera systems with remote monitoring, AI-powered detection, and 24/7 recording for complete security coverage.",
        color: "#06b6d4",
        gradient: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(59,130,246,0.1))",
        link: "/services",
        features: ["HD & 4K cameras", "Remote viewing app", "Night vision"],
    },
    {
        icon: MdElectricalServices,
        title: "AMC & Maintenance",
        desc: "Annual maintenance contracts ensuring your solar and security systems perform at peak efficiency all year round.",
        color: "#8b5cf6",
        gradient: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(168,85,247,0.1))",
        link: "/services",
        features: ["Quarterly checkups", "Panel cleaning", "24/7 support"],
    },
];

const whyUs = [
    {
        icon: FiShield,
        title: "Government Certified",
        desc: "MNRE empaneled installer with all required certifications",
        color: "#f59e0b",
    },
    {
        icon: MdVerified,
        title: "Premium Quality",
        desc: "Tier-1 solar panels with 25-year performance warranty",
        color: "#06b6d4",
    },
    {
        icon: HiOutlineSupport,
        title: "24/7 Support",
        desc: "Round-the-clock technical assistance and remote monitoring",
        color: "#8b5cf6",
    },
    {
        icon: FiAward,
        title: "Award Winning",
        desc: "Best solar installer award by UPNEDA two years running",
        color: "#10b981",
    },
    {
        icon: BsShieldCheck,
        title: "Subsidy Help",
        desc: "Complete guidance for government solar subsidies and loans",
        color: "#ef4444",
    },
    {
        icon: MdSecurity,
        title: "End-to-End Service",
        desc: "From design to installation, commissioning and monitoring",
        color: "#f97316",
    },
];

const projects = [
    {
        img: "Images/customer_img/cs_1.jpg",
        title: "Kharwa Kalan Installation",
        subtitle: "3 kW Ground Mount · Kharwa Kalan, MP",
        tag: "Residential",
    },
    {
        img: "Images/customer_img/cs_2.jpg",
        title: "Kharwa Kalan Installation II",
        subtitle: "3 kW Ground Mount · Kharwa Kalan, MP",
        tag: "Residential",
    },
    {
        img: "Images/customer_img/cs_3.jpg",
        title: "Nagda Residential",
        subtitle: "2 kW Rooftop · Nagda, MP",
        tag: "Residential",
    },
];

const testimonials = [
    {
        name: "Rajesh Verma",
        role: "Homeowner, Noida",
        rating: 5,
        text: "Vinayak Solar installed our 5 kW system and electricity bills dropped from ₹6,000 to under ₹500 per month. The team was professional, on time, and the system has been flawless for 2 years.",
    },
    {
        name: "Priya Agarwal",
        role: "Business Owner, Delhi",
        rating: 5,
        text: "The CCTV installation was done neatly with zero disruption to our business. Remote monitoring works perfectly, and response time when we had a query was under 30 minutes.",
    },
    {
        name: "Dr. Suresh Kumar",
        role: "Clinic Owner, Ghaziabad",
        rating: 5,
        text: "Installed 20 kW commercial solar with battery backup. Power cuts no longer affect our clinic operations. ROI expected within 4 years. Highly recommend Vinayak Solar!",
    },
];

export default function Home() {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const { isDark } = useTheme();

    // ── Theme tokens for inline styles ────────────────────────────
    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.55)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.40)" : "#64748b";
    const surface = isDark ? "rgba(255,255,255,0.03)" : "rgba(15,23,42,0.04)";
    const surfaceBdr = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)";
    const cardBg = isDark ? "rgba(3,7,26,0.95)" : "rgba(238,242,255,0.97)";

    return (
        <>
            {/* ============ HERO SECTION ============ */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex items-center overflow-hidden"
                style={{ position: "relative" }}
                aria-label="Hero - Solar & Security Solutions">
                {/* Parallax BG Image */}
                <motion.div className="absolute inset-0" style={{ y: heroY }}>
                    <img
                        src={HERO_BG}
                        alt="Solar panels on rooftop"
                        className="w-full h-full object-cover"
                        loading="eager"
                    />
                    {/* Deep cinematic overlay */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(135deg, rgba(3,7,26,0.95) 0%, rgba(3,7,26,0.78) 45%, rgba(3,7,26,0.90) 100%)",
                        }}
                    />
                    {/* Color mesh */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: [
                                "radial-gradient(ellipse at 15% 55%, rgba(245,158,11,0.15) 0%, transparent 55%)",
                                "radial-gradient(ellipse at 80% 15%, rgba(6,182,212,0.12) 0%, transparent 50%)",
                                "radial-gradient(ellipse at 65% 85%, rgba(139,92,246,0.08) 0%, transparent 45%)",
                            ].join(", "),
                        }}
                    />
                    {/* Grid overlay */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
                            backgroundSize: "60px 60px",
                            maskImage:
                                "linear-gradient(to bottom, transparent 0%, black 20%, black 70%, transparent 100%)",
                            WebkitMaskImage:
                                "linear-gradient(to bottom, transparent 0%, black 20%, black 70%, transparent 100%)",
                        }}
                    />
                </motion.div>

                {/* Hero Content */}
                <motion.div
                    className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full"
                    style={{ opacity: heroOpacity }}>
                    <div className="max-w-3xl">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                            style={{
                                background: "rgba(245,158,11,0.12)",
                                border: "1px solid rgba(245,158,11,0.3)",
                                backdropFilter: "blur(14px)",
                                boxShadow: "0 0 30px rgba(245,158,11,0.15)",
                            }}>
                            <span
                                className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"
                                style={{ boxShadow: "0 0 8px #f59e0b" }}
                            />
                            <span className="text-amber-400 text-sm font-medium">
                                MNRE Certified Solar & Security Experts
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            className="mb-6 leading-[1.1]"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{
                                fontFamily: "var(--font-orbitron)",
                                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                                fontWeight: 800,
                            }}>
                            <span
                                style={{
                                    color: "#fff",
                                    textShadow: "0 0 60px rgba(255,255,255,0.1)",
                                }}>
                                Power Your Home
                            </span>
                            <br />
                            <span className="gradient-text-solar">With Solar Energy</span>
                            <br />
                            <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.65em" }}>
                                & Smart Security
                            </span>
                        </motion.h1>

                        {/* Subheading */}
                        <motion.p
                            className="text-white/60 text-lg md:text-xl mb-8 leading-relaxed max-w-xl"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.35 }}>
                            India's trusted solar panel installation & CCTV surveillance company.
                            Save up to{" "}
                            <span
                                style={{
                                    color: "#fbbf24",
                                    fontWeight: 700,
                                    textShadow: "0 0 20px rgba(245,158,11,0.5)",
                                }}>
                                90% on electricity bills
                            </span>{" "}
                            and secure your property 24/7.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            className="flex flex-wrap gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.5 }}>
                            <Link
                                to="/contact"
                                className="btn-solar flex items-center gap-2 px-6 py-3.5 rounded-2xl text-white font-semibold text-base">
                                <FiPhone size={18} />
                                Get Free Quote
                                <FiArrowRight size={16} />
                            </Link>
                            <Link
                                to="/services"
                                className="btn-outline-solar flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-base">
                                Explore Services
                                <FiArrowRight size={16} />
                            </Link>
                        </motion.div>

                        {/* Trust badges */}
                        <motion.div
                            className="flex flex-wrap items-center gap-5 mt-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.7 }}>
                            {[
                                "MNRE Certified",
                                "ISO 9001:2015",
                                "500+ Projects",
                                "8 Years Trusted",
                            ].map((badge) => (
                                <div
                                    key={badge}
                                    className="flex items-center gap-1.5 text-sm text-white/55">
                                    <FiCheckCircle
                                        size={14}
                                        style={{
                                            color: "#10b981",
                                            filter: "drop-shadow(0 0 4px #10b981)",
                                        }}
                                    />
                                    {badge}
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Floating stats card */}
                    <motion.div
                        className="absolute right-0 bottom-0 hidden xl:block glass-medium rounded-2xl p-5 max-w-xs"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        style={{
                            border: "1px solid rgba(245,158,11,0.25)",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(245,158,11,0.1)",
                        }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{
                                    background: "rgba(245,158,11,0.2)",
                                    boxShadow: "0 0 16px rgba(245,158,11,0.3)",
                                }}>
                                <BsLightningCharge style={{ color: "#f59e0b" }} />
                            </div>
                            <span className="text-white/70 text-sm">Monthly Savings</span>
                        </div>
                        <div className="gradient-text-solar text-3xl font-bold font-tech mb-1">
                            ₹5,500
                        </div>
                        <div className="text-white/40 text-xs">Average savings per customer</div>
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}>
                    <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
                    <div className="w-px h-8 bg-linear-to-b from-amber-400/40 to-transparent" />
                </motion.div>
            </section>

            {/* ============ STATS SECTION ============ */}
            <section className="relative z-10 py-16 px-6" aria-label="Company statistics">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection>
                        <StatsCounter stats={stats} />
                    </AnimatedSection>
                </div>
            </section>

            {/* ============ WHY SOLAR + WHY CHOOSE US SCROLLS ============ */}
            <WhySolarChooseSection />

            {/* ============ SERVICES OVERVIEW ============ */}
            <section className="relative z-10 py-20 px-6" aria-label="Our services">
                <div className="max-w-7xl mx-auto">
                    {/* Section header */}
                    <AnimatedSection className="text-center mb-14">
                        <div
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm"
                            style={{
                                background: "rgba(245,158,11,0.1)",
                                border: "1px solid rgba(245,158,11,0.2)",
                                color: "#f59e0b",
                            }}>
                            <MdSolarPower size={16} /> What We Offer
                        </div>
                        <h2
                            className="text-4xl md:text-5xl font-bold text-white mb-4"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Our <span className="gradient-text-solar">Core Services</span>
                        </h2>
                        <p className="text-white/50 text-lg max-w-2xl mx-auto">
                            Complete energy and security solutions tailored for your residential or
                            commercial needs
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {services.map((service, i) => (
                            <StaggerItem key={i}>
                                <Link
                                    to={service.link}
                                    className="block h-full"
                                    aria-label={`Learn more about ${service.title}`}>
                                    <div
                                        className="card-3d glass rounded-2xl p-7 h-full group cursor-pointer relative overflow-hidden"
                                        style={{
                                            border: `1px solid rgba(${service.color === "#f59e0b" ? "245,158,11" : service.color === "#06b6d4" ? "6,182,212" : "139,92,246"},0.15)`,
                                        }}>
                                        {/* Background glow on hover */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                                            style={{ background: service.gradient }}
                                        />

                                        <div className="relative z-10">
                                            {/* Icon */}
                                            <div
                                                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl"
                                                style={{
                                                    background: `${service.color}20`,
                                                    color: service.color,
                                                    border: `1px solid ${service.color}30`,
                                                }}>
                                                <service.icon />
                                            </div>

                                            <h3
                                                className="text-xl font-bold text-white mb-3"
                                                style={{ fontFamily: "var(--font-space)" }}>
                                                {service.title}
                                            </h3>
                                            <p className="text-white/55 text-sm leading-relaxed mb-5">
                                                {service.desc}
                                            </p>

                                            {/* Features */}
                                            <ul className="space-y-2 mb-5">
                                                {service.features.map((f) => (
                                                    <li
                                                        key={f}
                                                        className="flex items-center gap-2 text-sm text-white/60">
                                                        <FiCheckCircle
                                                            size={14}
                                                            style={{
                                                                color: service.color,
                                                                flexShrink: 0,
                                                            }}
                                                        />
                                                        {f}
                                                    </li>
                                                ))}
                                            </ul>

                                            <div
                                                className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                                                style={{ color: service.color }}>
                                                Learn More <FiArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* ============ SOLAR CALCULATOR ============ */}
            <section className="relative z-10 py-20 px-6" aria-label="Solar savings calculator">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <AnimatedSection direction="left">
                            <div
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                style={{
                                    background: "rgba(245,158,11,0.1)",
                                    border: "1px solid rgba(245,158,11,0.2)",
                                    color: "#f59e0b",
                                }}>
                                <BsLightningCharge size={14} /> Free Savings Estimator
                            </div>
                            <h2
                                className="text-3xl md:text-4xl font-bold mb-4"
                                style={{ fontFamily: "var(--font-orbitron)", color: txt }}>
                                How Much Will <br />
                                <span className="gradient-text-solar">You Save?</span>
                            </h2>
                            <p className="leading-relaxed mb-6" style={{ color: txtMuted }}>
                                Calculate savings for both{" "}
                                <strong style={{ color: "#f59e0b" }}>On-Grid</strong> and{" "}
                                <strong style={{ color: "#06b6d4" }}>Off-Grid</strong> solar
                                systems. Includes PM Surya Ghar subsidy for on-grid residential
                                systems.
                            </p>
                            <div className="space-y-3">
                                {[
                                    "On-Grid & Off-Grid comparison",
                                    "PM Surya Ghar subsidy auto-included",
                                    "Based on actual UP/MP electricity tariffs",
                                    "No sign-up or email required",
                                ].map((point) => (
                                    <div
                                        key={point}
                                        className="flex items-center gap-2.5 text-sm"
                                        style={{ color: txtMuted }}>
                                        <FiCheckCircle
                                            size={14}
                                            style={{ color: "#10b981", flexShrink: 0 }}
                                        />
                                        {point}
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                        <AnimatedSection direction="right" delay={0.15}>
                            <SolarCalculator />
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* ============ PM SURYA GHAR SECTION ============ */}
            <PMSuryaGharSection />

            {/* ============ ON-GRID / OFF-GRID SECTION ============ */}
            <OnGridOffGridSection />

            {/* ============ WHY GO SOLAR ============ */}
            <WhyGoSolar />

            {/* ============ GOING SOLAR FOR HOME ============ */}
            <GoingSolarHome />

            {/* ============ SERVICES OFFERED (numbered grid) ============ */}
            <ServicesOffered />

            {/* ============ WHY CHOOSE US ============ */}
            <section
                className="relative z-10 py-20 px-6 overflow-hidden"
                aria-label="Why choose Vinayak Solar">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                        {/* Left: Image */}
                        <AnimatedSection direction="left">
                            <div className="relative">
                                <div
                                    className="rounded-3xl overflow-hidden"
                                    style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                                    <img
                                        src={GREEN_IMG}
                                        alt="Renewable energy technology"
                                        className="w-full h-80 lg:h-96 object-cover"
                                    />
                                    <div
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            background:
                                                "linear-gradient(to top right, rgba(5,11,26,0.6), transparent)",
                                        }}
                                    />
                                </div>
                                {/* Floating badge */}
                                <div
                                    className="absolute -bottom-5 -right-5 glass rounded-2xl p-4"
                                    style={{ border: "1px solid rgba(16,185,129,0.3)" }}>
                                    <div className="text-2xl font-bold gradient-text-solar font-tech">
                                        8+
                                    </div>
                                    <div className="text-white/50 text-xs">Years of Excellence</div>
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Right: Content */}
                        <div>
                            <AnimatedSection direction="right" delay={0.1}>
                                <div
                                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                    style={{
                                        background: "rgba(6,182,212,0.1)",
                                        border: "1px solid rgba(6,182,212,0.2)",
                                        color: "#06b6d4",
                                    }}>
                                    <FiAward size={14} /> Why Choose Us
                                </div>
                                <h2
                                    className="text-3xl md:text-4xl font-bold text-white mb-4"
                                    style={{ fontFamily: "var(--font-orbitron)" }}>
                                    India's Most{" "}
                                    <span className="gradient-text-security">Trusted</span>
                                    <br />
                                    Solar & Security Partner
                                </h2>
                                <p className="text-white/55 mb-8 leading-relaxed">
                                    With 8 years of experience, government certifications, and 500+
                                    successful installations, we're the name families and businesses
                                    trust for clean energy and smart security.
                                </p>
                            </AnimatedSection>

                            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {whyUs.map((item, i) => (
                                    <StaggerItem key={i}>
                                        <div
                                            className="flex items-start gap-3 p-4 rounded-xl group"
                                            style={{
                                                background: surface,
                                                border: `1px solid ${surfaceBdr}`,
                                                transition: "all 0.3s ease",
                                            }}
                                            onMouseEnter={(e) => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.background = isDark
                                                    ? "rgba(255,255,255,0.06)"
                                                    : "rgba(15,23,42,0.07)";
                                                el.style.borderColor = `${item.color}30`;
                                            }}
                                            onMouseLeave={(e) => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.background = surface;
                                                el.style.borderColor = surfaceBdr;
                                            }}>
                                            <div
                                                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                                                style={{
                                                    background: `${item.color}15`,
                                                    color: item.color,
                                                }}>
                                                <item.icon size={16} />
                                            </div>
                                            <div>
                                                <div
                                                    className="text-sm font-semibold mb-0.5"
                                                    style={{ color: txt }}>
                                                    {item.title}
                                                </div>
                                                <div
                                                    className="text-xs leading-relaxed"
                                                    style={{ color: txtFaint }}>
                                                    {item.desc}
                                                </div>
                                            </div>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ FEATURED PROJECTS ============ */}
            <section className="relative z-10 py-20 px-6" aria-label="Featured projects">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm"
                            style={{
                                background: "rgba(139,92,246,0.1)",
                                border: "1px solid rgba(139,92,246,0.2)",
                                color: "#8b5cf6",
                            }}>
                            Our Work
                        </div>
                        <h2
                            className="text-4xl md:text-5xl font-bold mb-4"
                            style={{ fontFamily: "var(--font-orbitron)", color: txt }}>
                            Featured <span className="gradient-text">Projects</span>
                        </h2>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {projects.map((proj) => (
                            <StaggerItem key={proj.title}>
                                <div
                                    className="project-card rounded-2xl overflow-hidden group"
                                    style={{ border: `1px solid ${surfaceBdr}` }}>
                                    <img
                                        src={proj.img}
                                        alt={proj.title}
                                        className="w-full h-64 object-cover"
                                        loading="lazy"
                                    />
                                    <div className="overlay">
                                        <div>
                                            <span
                                                className="text-xs px-2.5 py-1 rounded-full font-medium mb-2 inline-block"
                                                style={{
                                                    background: "rgba(245,158,11,0.2)",
                                                    color: "#f59e0b",
                                                    border: "1px solid rgba(245,158,11,0.3)",
                                                }}>
                                                {proj.tag}
                                            </span>
                                            <h3 className="text-white font-bold text-lg">
                                                {proj.title}
                                            </h3>
                                            <p className="text-white/60 text-sm">{proj.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="p-4" style={{ background: cardBg }}>
                                        <span
                                            className="text-xs px-2 py-0.5 rounded-full mb-2 inline-block"
                                            style={{
                                                background: "rgba(245,158,11,0.15)",
                                                color: "#f59e0b",
                                            }}>
                                            {proj.tag}
                                        </span>
                                        <h3
                                            className="font-semibold text-sm"
                                            style={{ color: txt }}>
                                            {proj.title}
                                        </h3>
                                        <p className="text-xs mt-1" style={{ color: txtFaint }}>
                                            {proj.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>

                    <AnimatedSection className="text-center mt-10">
                        <Link
                            to="/projects"
                            className="btn-outline-solar inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm">
                            View All Projects <FiArrowRight />
                        </Link>
                    </AnimatedSection>
                </div>
            </section>

            {/* ============ CUSTOMER GALLERY ============ */}
            <CustomerGallery />

            {/* ============ TESTIMONIALS ============ */}
            <section className="relative z-10 py-20 px-6" aria-label="Customer testimonials">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-white mb-4"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            What Our <span className="gradient-text-solar">Clients Say</span>
                        </h2>
                        <p className="text-white/50 text-lg">
                            Real experiences from satisfied customers
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <StaggerItem key={i}>
                                <div
                                    className="testimonial-card glass-medium rounded-2xl p-7 h-full"
                                    style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                                    {/* Stars */}
                                    <div className="flex gap-1 mb-4">
                                        {Array.from({ length: t.rating }).map((_, s) => (
                                            <FiStar
                                                key={s}
                                                size={14}
                                                style={{ color: "#f59e0b", fill: "#f59e0b" }}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-white/65 text-sm leading-relaxed mb-5 relative z-10">
                                        "{t.text}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                                            style={{
                                                background:
                                                    "linear-gradient(135deg, #f59e0b, #f97316)",
                                                color: "white",
                                            }}>
                                            {t.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="text-white font-semibold text-sm">
                                                {t.name}
                                            </div>
                                            <div className="text-white/40 text-xs">{t.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* ============ CTA SECTION ============ */}
            <section className="relative z-10 py-20 px-6" aria-label="Call to action">
                <div className="max-w-5xl mx-auto">
                    <AnimatedSection>
                        <div
                            className="rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
                            style={{
                                background:
                                    "linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(6,182,212,0.1) 50%, rgba(139,92,246,0.12) 100%)",
                                border: "1px solid rgba(245,158,11,0.2)",
                            }}>
                            {/* BG glow */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background:
                                        "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.12), transparent 70%)",
                                }}
                            />

                            <div className="relative z-10">
                                <div
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
                                    style={{
                                        background: "rgba(245,158,11,0.15)",
                                        border: "1px solid rgba(245,158,11,0.3)",
                                        color: "#f59e0b",
                                        fontSize: "0.875rem",
                                    }}>
                                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                                    Free Consultation Available
                                </div>
                                <h2
                                    className="text-3xl md:text-5xl font-bold text-white mb-5"
                                    style={{ fontFamily: "var(--font-orbitron)" }}>
                                    Start Saving with Solar
                                    <br />
                                    <span className="gradient-text-solar">Today!</span>
                                </h2>
                                <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
                                    Get a free site survey, custom design, and savings estimate. No
                                    obligation.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Link
                                        to="/contact"
                                        className="btn-solar flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-base">
                                        <FiPhone size={18} />
                                        Book Free Survey
                                    </Link>
                                    <a
                                        href="tel:+919876543210"
                                        className="btn-security flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-base">
                                        Call Now: +91 98765 43210
                                    </a>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "LocalBusiness",
                        name: "Vinayak Solar System & Security",
                        description:
                            "Solar panel installation and CCTV security system provider in Noida, Madhya Pradesh",
                        url: "https://vinayaksolarsystem.in",
                        telephone: "+91-9876543210",
                        email: "info@vinayaksolarsystem.in",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: "123 Solar Street, Sector 15",
                            addressLocality: "Noida",
                            addressRegion: "Uttar Pradesh",
                            postalCode: "201301",
                            addressCountry: "IN",
                        },
                        geo: {
                            "@type": "GeoCoordinates",
                            latitude: 28.5355,
                            longitude: 77.391,
                        },
                        openingHoursSpecification: {
                            "@type": "OpeningHoursSpecification",
                            dayOfWeek: [
                                "Monday",
                                "Tuesday",
                                "Wednesday",
                                "Thursday",
                                "Friday",
                                "Saturday",
                            ],
                            opens: "09:00",
                            closes: "18:00",
                        },
                        sameAs: [
                            "https://facebook.com/vinayaksolarsystem",
                            "https://instagram.com/vinayaksolarsystem",
                        ],
                    }),
                }}
            />
        </>
    );
}

