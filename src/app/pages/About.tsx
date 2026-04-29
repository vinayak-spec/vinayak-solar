import { Link } from "react-router";
import { FiArrowRight, FiAward, FiCheckCircle, FiUsers } from "react-icons/fi";
import { MdSolarPower, MdSecurity, MdVerified } from "react-icons/md";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";
import { StatsCounter } from "../components/StatsCounter";
import { BsLightningCharge, BsStarFill } from "react-icons/bs";

const TEAM_IMG =
    "https://images.unsplash.com/photo-1709195325979-efb62c1f01a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlbmdpbmVlciUyMHRlYW0lMjBzb2xhciUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzczODM3NjA0fDA&ixlib=rb-4.1.0&q=80&w=1080";
const ENG_IMG =
    "https://images.unsplash.com/photo-1660074127797-1c429fbb8cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwZW5naW5lZXIlMjB0ZWNobmljaWFuJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzczODM3NjE1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const SOLAR_IMG =
    "https://images.unsplash.com/photo-1770149682916-b3f31bcd8174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW5zdGFsbGF0aW9uJTIwd29ya2VyJTIwcm9vZnRvcHxlbnwxfHx8fDE3NzM4Mzc2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080";

const teamMembers = [
    {
        name: "Rajesh Vinayak",
        role: "Founder & CEO",
        expertise: "Solar Energy Systems",
        exp: "15+ years",
        img: TEAM_IMG,
        bio: "Electrical engineer with IIT background. Founded Vinayak Solar with a mission to make clean energy accessible to every Indian household.",
        color: "#f59e0b",
    },
    {
        name: "Priya Sharma",
        role: "Head of Solar Division",
        expertise: "PV System Design",
        exp: "10+ years",
        img: ENG_IMG,
        bio: "MNRE-certified solar engineer specializing in rooftop PV design, energy auditing, and subsidy optimization for residential projects.",
        color: "#06b6d4",
    },
    {
        name: "Arun Kumar Singh",
        role: "CCTV Systems Head",
        expertise: "IP Surveillance",
        exp: "12+ years",
        img: SOLAR_IMG,
        bio: "Security systems expert with extensive experience in enterprise CCTV, AI analytics, and smart building security integration.",
        color: "#8b5cf6",
    },
    {
        name: "Neha Gupta",
        role: "Customer Success Manager",
        expertise: "Client Relations",
        exp: "7+ years",
        img: TEAM_IMG,
        bio: "Dedicated to ensuring every client receives outstanding service from inquiry through installation and beyond. Your satisfaction is our priority.",
        color: "#10b981",
    },
];

const milestones = [
    {
        year: "2016",
        title: "Founded",
        desc: "Started with 5 residential solar installations in Noida",
        color: "#f59e0b",
    },
    {
        year: "2017",
        title: "MNRE Certification",
        desc: "Became official MNRE empaneled solar installer in UP",
        color: "#06b6d4",
    },
    {
        year: "2018",
        title: "CCTV Division Launch",
        desc: "Expanded into IP-based surveillance and security systems",
        color: "#8b5cf6",
    },
    {
        year: "2019",
        title: "100th Project",
        desc: "Celebrated 100 successful installations across Madhya Pradesh",
        color: "#10b981",
    },
    {
        year: "2020",
        title: "ISO Certification",
        desc: "Achieved ISO 9001:2015 quality management certification",
        color: "#ef4444",
    },
    {
        year: "2021",
        title: "UPNEDA Award",
        desc: "Won Best Solar Installer award by UPNEDA for North India",
        color: "#f97316",
    },
    {
        year: "2022",
        title: "1 MW Installed",
        desc: "Crossed 1 megawatt cumulative solar installation milestone",
        color: "#f59e0b",
    },
    {
        year: "2023",
        title: "2 MW & 500+ Projects",
        desc: "500+ projects completed, 2MW+ capacity across NCR",
        color: "#06b6d4",
    },
];

const certifications = [
    {
        name: "MNRE Empaneled",
        desc: "Ministry of New & Renewable Energy",
        icon: "🏛️",
        color: "#f59e0b",
    },
    { name: "ISO 9001:2015", desc: "Quality Management System", icon: "✅", color: "#10b981" },
    {
        name: "UPNEDA Approved",
        desc: "UP New & Renewable Energy Dev. Agency",
        icon: "⚡",
        color: "#06b6d4",
    },
    { name: "CEA Registered", desc: "Central Electricity Authority", icon: "🔌", color: "#8b5cf6" },
    {
        name: "Authorised Installer",
        desc: "Luminous, Solis, Deye, Growatt",
        icon: "🏅",
        color: "#ef4444",
    },
    { name: "CISA Member", desc: "CCTV & IP Security Assoc.", icon: "🛡️", color: "#f97316" },
];

const values = [
    {
        icon: "🌱",
        title: "Sustainability",
        desc: "Every project contributes to a greener, cleaner India",
    },
    { icon: "🔧", title: "Quality", desc: "Only Tier-1 products with verified warranties" },
    { icon: "🤝", title: "Trust", desc: "Transparent pricing, no hidden charges, ever" },
    {
        icon: "⚡",
        title: "Innovation",
        desc: "Latest technology for maximum efficiency and returns",
    },
];

const stats = [
    {
        value: 500,
        suffix: "+",
        label: "Projects",
        sublabel: "Completed",
        icon: <MdSolarPower />,
        color: "#f59e0b",
    },
    {
        value: 8,
        suffix: "+",
        label: "Years",
        sublabel: "Experience",
        icon: <FiAward />,
        color: "#06b6d4",
    },
    {
        value: 25,
        suffix: "+",
        label: "Engineers",
        sublabel: "Certified team",
        icon: <FiUsers />,
        color: "#8b5cf6",
    },
    {
        value: 1200,
        suffix: "+",
        label: "Clients",
        sublabel: "Satisfied",
        icon: <BsStarFill />,
        color: "#10b981",
    },
];

export default function About() {
    return (
        <>
            {/* Header */}
            <section className="relative py-24 px-6 overflow-hidden" aria-label="About page header">
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse at 40% 50%, rgba(16,185,129,0.1), transparent 60%)",
                    }}
                />
                <div className="max-w-7xl mx-auto relative z-10">
                    <AnimatedSection>
                        <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                            <Link to="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span>/</span>
                            <span style={{ color: "#10b981" }}>About</span>
                        </div>
                        <h1
                            className="text-4xl md:text-6xl font-bold text-white mb-5"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            About{" "}
                            <span
                                style={{
                                    background: "linear-gradient(135deg, #10b981, #06b6d4)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}>
                                VSS
                            </span>
                        </h1>
                        <p className="text-white/60 text-lg max-w-2xl">
                            Powering India's transition to clean energy and smart security since
                            2016.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Our Story */}
            <section className="relative z-10 py-16 px-6" aria-label="Our story">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                        <AnimatedSection direction="left">
                            <div className="relative">
                                <div
                                    className="rounded-3xl overflow-hidden"
                                    style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                                    <img
                                        src={TEAM_IMG}
                                        alt="Vinayak Solar team"
                                        className="w-full h-96 object-cover"
                                        loading="lazy"
                                    />
                                    <div
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            background:
                                                "linear-gradient(to bottom right, rgba(5,11,26,0.5), transparent)",
                                        }}
                                    />
                                </div>
                                <div
                                    className="absolute -bottom-4 -right-4 glass rounded-2xl p-5"
                                    style={{ border: "1px solid rgba(245,158,11,0.25)" }}>
                                    <div className="gradient-text-solar text-2xl font-bold font-tech">
                                        8+ Years
                                    </div>
                                    <div className="text-white/50 text-xs">
                                        Trusted in Madhya Pradesh
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection direction="right" delay={0.1}>
                            <div
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-sm"
                                style={{
                                    background: "rgba(245,158,11,0.1)",
                                    border: "1px solid rgba(245,158,11,0.2)",
                                    color: "#f59e0b",
                                }}>
                                Our Story
                            </div>
                            <h2
                                className="text-3xl md:text-4xl font-bold text-white mb-5"
                                style={{ fontFamily: "var(--font-orbitron)" }}>
                                From a Vision to
                                <br />
                                <span className="gradient-text-solar">India's Clean Energy</span>
                            </h2>
                            <div className="space-y-4 text-white/60 leading-relaxed text-sm">
                                <p>
                                    Vinayak Solar System & Security was founded in 2016 by Rajesh
                                    Vinayak, an IIT-trained electrical engineer with a passion for
                                    renewable energy. Starting with just 5 residential rooftop solar
                                    installations in Noida, we have grown into one of Madhya
                                    Pradesh's most trusted solar and security companies.
                                </p>
                                <p>
                                    Our journey began with a simple belief: every Indian family
                                    deserves access to clean, affordable electricity. Today, we've
                                    helped 1,200+ homeowners and businesses slash their electricity
                                    bills by up to 90% through solar energy.
                                </p>
                                <p>
                                    In 2018, we expanded into CCTV and surveillance systems,
                                    offering comprehensive security solutions alongside our solar
                                    portfolio. This dual expertise makes us the one-stop shop for
                                    energy and security needs across NCR.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3 mt-6">
                                {[
                                    "MNRE Certified",
                                    "ISO 9001",
                                    "Award Winning",
                                    "25+ Engineers",
                                ].map((b) => (
                                    <div
                                        key={b}
                                        className="flex items-center gap-1.5 text-xs text-white/60 px-3 py-1.5 rounded-full"
                                        style={{
                                            background: "rgba(255,255,255,0.05)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                        }}>
                                        <FiCheckCircle size={11} style={{ color: "#10b981" }} /> {b}
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="relative z-10 py-16 px-6" aria-label="Company statistics">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection>
                        <StatsCounter stats={stats} />
                    </AnimatedSection>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="relative z-10 py-16 px-6" aria-label="Mission vision values">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <h2
                            className="text-3xl md:text-4xl font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Mission, Vision & <span className="gradient-text">Values</span>
                        </h2>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {[
                            {
                                title: "🎯 Our Mission",
                                content:
                                    "To accelerate India's energy transition by making solar power accessible, affordable, and reliable for every home and business while ensuring the highest standards of safety and security.",
                                color: "#f59e0b",
                            },
                            {
                                title: "🔭 Our Vision",
                                content:
                                    "To be India's most trusted renewable energy and security company, powering 1 lakh homes with solar energy and securing 50,000 businesses by 2030.",
                                color: "#06b6d4",
                            },
                            {
                                title: "🌍 Our Commitment",
                                content:
                                    "Every solar installation prevents an average 4 tons of CO₂ annually. Our 500+ projects collectively save over 2,000 tons of carbon emissions every year.",
                                color: "#10b981",
                            },
                        ].map((item, i) => (
                            <AnimatedSection key={i} delay={i * 0.1}>
                                <div
                                    className="glass rounded-2xl p-7 h-full"
                                    style={{ border: `1px solid ${item.color}15` }}>
                                    <h3
                                        className="text-white font-bold text-lg mb-4"
                                        style={{ fontFamily: "var(--font-space)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="text-white/55 text-sm leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>

                    <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {values.map((v, i) => (
                            <StaggerItem key={i}>
                                <div
                                    className="glass-medium rounded-2xl p-5 text-center"
                                    style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                    <div className="text-3xl mb-2">{v.icon}</div>
                                    <div className="text-white font-semibold text-sm mb-1">
                                        {v.title}
                                    </div>
                                    <div className="text-white/45 text-xs">{v.desc}</div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Team */}
            <section className="relative z-10 py-16 px-6" aria-label="Our team">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm"
                            style={{
                                background: "rgba(6,182,212,0.1)",
                                border: "1px solid rgba(6,182,212,0.2)",
                                color: "#06b6d4",
                            }}>
                            <FiUsers size={14} /> Meet the Team
                        </div>
                        <h2
                            className="text-3xl md:text-4xl font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            The People Behind{" "}
                            <span className="gradient-text-security">Vinayak Solar</span>
                        </h2>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamMembers.map((member, i) => (
                            <StaggerItem key={i}>
                                <div
                                    className="glass rounded-2xl overflow-hidden group card-3d"
                                    style={{ border: `1px solid ${member.color}15` }}>
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={member.img}
                                            alt={member.name}
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background: `linear-gradient(to top, rgba(5,11,26,0.8), transparent)`,
                                            }}
                                        />
                                        <div className="absolute bottom-3 left-3">
                                            <div
                                                className="px-2 py-0.5 rounded-full text-xs font-medium"
                                                style={{
                                                    background: `${member.color}20`,
                                                    color: member.color,
                                                    border: `1px solid ${member.color}30`,
                                                }}>
                                                {member.exp}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3
                                            className="text-white font-bold text-base mb-0.5"
                                            style={{ fontFamily: "var(--font-space)" }}>
                                            {member.name}
                                        </h3>
                                        <div
                                            className="text-sm font-medium mb-1"
                                            style={{ color: member.color }}>
                                            {member.role}
                                        </div>
                                        <div className="text-xs text-white/40 mb-3">
                                            {member.expertise}
                                        </div>
                                        <p className="text-white/50 text-xs leading-relaxed">
                                            {member.bio}
                                        </p>
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Milestones */}
            <section className="relative z-10 py-16 px-6" aria-label="Company milestones">
                <div className="max-w-5xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <h2
                            className="text-3xl md:text-4xl font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Our <span className="gradient-text-solar">Journey</span>
                        </h2>
                    </AnimatedSection>

                    <div className="space-y-4">
                        {milestones.map((m, i) => (
                            <AnimatedSection
                                key={i}
                                direction={i % 2 === 0 ? "left" : "right"}
                                delay={i * 0.05}>
                                <div
                                    className="flex items-start gap-5 p-5 rounded-2xl glass group"
                                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                                    onMouseEnter={(e) =>
                                        ((e.currentTarget as HTMLElement).style.borderColor =
                                            `${m.color}25`)
                                    }
                                    onMouseLeave={(e) =>
                                        ((e.currentTarget as HTMLElement).style.borderColor =
                                            "rgba(255,255,255,0.06)")
                                    }>
                                    <div
                                        className="w-14 h-12 rounded-xl flex items-center justify-center shrink-0 font-tech font-bold text-sm"
                                        style={{
                                            background: `${m.color}15`,
                                            color: m.color,
                                            border: `1px solid ${m.color}25`,
                                        }}>
                                        {m.year}
                                    </div>
                                    <div>
                                        <div className="text-white font-semibold text-sm mb-1">
                                            {m.title}
                                        </div>
                                        <div className="text-white/50 text-xs">{m.desc}</div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="relative z-10 py-16 px-6" aria-label="Certifications">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-12">
                        <h2
                            className="text-3xl font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Certifications & <span className="gradient-text">Affiliations</span>
                        </h2>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {certifications.map((cert, i) => (
                            <StaggerItem key={i}>
                                <div
                                    className="glass rounded-2xl p-5 text-center group"
                                    style={{ border: `1px solid ${cert.color}15` }}
                                    onMouseEnter={(e) => {
                                        (e.currentTarget as HTMLElement).style.borderColor =
                                            `${cert.color}35`;
                                        (e.currentTarget as HTMLElement).style.transform =
                                            "translateY(-4px)";
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.currentTarget as HTMLElement).style.borderColor =
                                            `${cert.color}15`;
                                        (e.currentTarget as HTMLElement).style.transform =
                                            "translateY(0)";
                                    }}>
                                    <div className="text-2xl mb-2">{cert.icon}</div>
                                    <div className="text-white font-semibold text-xs mb-1">
                                        {cert.name}
                                    </div>
                                    <div className="text-white/35 text-xs leading-snug">
                                        {cert.desc}
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* CTA */}
            <section className="relative z-10 py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <AnimatedSection>
                        <div
                            className="glass rounded-3xl p-10"
                            style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                            <h3
                                className="text-2xl font-bold text-white mb-3"
                                style={{ fontFamily: "var(--font-orbitron)" }}>
                                Join Our Growing Family
                            </h3>
                            <p className="text-white/55 mb-6 text-sm">
                                Be among 1200+ satisfied customers who made the smart switch
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="btn-solar flex items-center gap-2 px-8 py-3.5 rounded-2xl text-white font-semibold">
                                    Get Started Today <FiArrowRight />
                                </Link>
                                <Link
                                    to="/projects"
                                    className="btn-outline-solar flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold">
                                    View Our Work
                                </Link>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </>
    );
}

