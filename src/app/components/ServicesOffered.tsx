import { motion } from "motion/react";
import { Link } from "react-router";
import { FiArrowRight } from "react-icons/fi";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useTheme } from "../context/ThemeContext";

const servicesList = [
    {
        num: "01",
        title: "Solar Energy Consulting",
        desc: "Expert advice and guidance on adopting solar energy, including feasibility studies, financial analysis, and regulatory compliance.",
        color: "#f59e0b",
    },
    {
        num: "02",
        title: "Site Assessment",
        desc: "Let our experts assess your property to determine solar viability and recommend the most efficient system size.",
        color: "#06b6d4",
    },
    {
        num: "03",
        title: "Solar System Design",
        desc: "Creating customised solar energy solutions tailored to specific energy needs and property characteristics.",
        color: "#8b5cf6",
    },
    {
        num: "04",
        title: "Solar Panel Installation",
        desc: "Setting up solar panels on residential, commercial, or industrial properties with certified engineers.",
        color: "#10b981",
    },
    {
        num: "05",
        title: "Solar Financing",
        desc: "Assisting customers in securing financing options for solar energy projects, such as leases, loans, or power purchase agreements (PPAs).",
        color: "#ef4444",
    },
    {
        num: "06",
        title: "Monitoring & Optimization",
        desc: "Implementing systems to monitor energy production and optimize performance over time.",
        color: "#f97316",
    },
    {
        num: "07",
        title: "Maintenance & Repairs",
        desc: "Regular upkeep and troubleshooting to ensure optimal performance of solar energy systems.",
        color: "#3b82f6",
    },
    {
        num: "08",
        title: "Solar Panel Cleaning",
        desc: "Periodic cleaning to remove dirt, dust, and debris that can accumulate on solar panels and decrease efficiency.",
        color: "#14b8a6",
    },
];

export function ServicesOffered() {
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.55)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.38)" : "#64748b";
    const surface = isDark ? "rgba(255,255,255,0.03)" : "#ffffff";
    const surfaceBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.09)";
    const divider = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.07)";

    return (
        <section className="relative z-10 py-20 px-6" aria-label="Services that we offer">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <AnimatedSection className="text-center mb-14">
                    <p
                        className="tracking-[0.25em] uppercase text-xs mb-3 font-semibold"
                        style={{ color: "#f59e0b" }}>
                        How We Can Help You
                    </p>
                    <h2
                        className="text-3xl md:text-5xl font-bold mb-4"
                        style={{ color: txt, fontFamily: "var(--font-orbitron)" }}>
                        Services That <span className="gradient-text-solar">We Offer</span>
                    </h2>
                    <p
                        className="text-base max-w-2xl mx-auto leading-relaxed"
                        style={{ color: txtMuted }}>
                        We offer a range of services to ensure your switch to solar power is{" "}
                        <span style={{ color: "#f59e0b", fontWeight: 600 }}>seamless</span> and{" "}
                        <span style={{ color: "#10b981", fontWeight: 600 }}>successful</span>.
                    </p>
                </AnimatedSection>

                {/* Grid */}
                <StaggerContainer
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px"
                    style={{ background: divider }}>
                    {servicesList.map((svc, i) => (
                        <StaggerItem key={svc.num}>
                            <motion.div
                                className="p-7 h-full relative overflow-hidden group"
                                style={{ background: surface }}
                                whileHover={{
                                    backgroundColor: isDark
                                        ? "rgba(255,255,255,0.05)"
                                        : "rgba(245,158,11,0.03)",
                                }}>
                                {/* Hover border accent */}
                                <div
                                    className="absolute left-0 top-0 w-0.5 h-0 group-hover:h-full transition-all duration-500 rounded-r"
                                    style={{ background: svc.color }}
                                />

                                {/* Number */}
                                <div
                                    className="text-xs font-bold mb-3 font-tech"
                                    style={{
                                        color: svc.color,
                                        fontFamily: "var(--font-orbitron)",
                                    }}>
                                    {svc.num}
                                </div>

                                {/* Title */}
                                <h3
                                    className="font-bold text-base mb-3 leading-snug"
                                    style={{ color: txt, fontFamily: "var(--font-space)" }}>
                                    {svc.title}
                                </h3>

                                {/* Desc */}
                                <p className="text-sm leading-relaxed" style={{ color: txtFaint }}>
                                    {svc.desc}
                                </p>

                                {/* Arrow on hover */}
                                <div
                                    className="flex items-center gap-1 text-xs font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                    style={{ color: svc.color }}>
                                    Learn more <FiArrowRight size={11} />
                                </div>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Grid outer border */}
                <div
                    className="rounded-2xl overflow-hidden"
                    style={{ border: `1px solid ${surfaceBdr}`, marginTop: -1 }}
                />

                {/* CTA */}
                <AnimatedSection className="text-center mt-12">
                    <Link
                        to="/services"
                        className="btn-solar inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-white font-semibold">
                        View All Services <FiArrowRight size={16} />
                    </Link>
                </AnimatedSection>
            </div>
        </section>
    );
}

