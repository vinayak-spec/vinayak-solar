import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { FiArrowRight, FiZap, FiEye } from "react-icons/fi";
import { AnimatedSection } from "../components/AnimatedSection";

const SOLAR1 =
    "https://images.unsplash.com/photo-1771479755134-9c1e3143c110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJvb2Z0b3AlMjBpbnN0YWxsYXRpb24lMjByZXNpZGVudGlhbHxlbnwxfHx8fDE3NzM4Mzc2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const SOLAR2 =
    "https://images.unsplash.com/photo-1670519808965-16b9b2f724af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGZhcm0lMjBjb21tZXJjaWFsJTIwcGFuZWxzfGVufDF8fHx8MTc3MzgzNzYwM3ww&ixlib=rb-4.1.0&q=80&w=1080";
const SOLAR3 =
    "https://images.unsplash.com/photo-1770149682916-b3f31bcd8174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW5zdGFsbGF0aW9uJTIwd29ya2VyJTIwcm9vZnRvcHxlbnwxfHx8fDE3NzM4Mzc2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080";
const SOLAR4 =
    "https://images.unsplash.com/photo-1772267647551-52d8f1cc88ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBzb2xhciUyMHBvd2VyJTIwc3lzdGVtfGVufDF8fHx8MTc3MzgzNzYxM3ww&ixlib=rb-4.1.0&q=80&w=1080";
const SOLAR5 =
    "https://images.unsplash.com/photo-1767768389516-265cdd50a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5ld2FibGUlMjBlbmVyZ3klMjBncmVlbiUyMHRlY2hub2xvZ3klMjBmdXR1cmV8ZW58MXx8fHwxNzczODM3NjE1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const CCTV1 =
    "https://images.unsplash.com/photo-1771856184367-cf47c0097daf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDQ1RWJTIwc2VjdXJpdHklMjBjYW1lcmElMjBpbnN0YWxsYXRpb24lMjBidWlsZGluZ3xlbnwxfHx8fDE3NzM4Mzc2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CCTV2 =
    "https://images.unsplash.com/photo-1766507680497-9dda2731738c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBzZWN1cml0eSUyMHN5c3RlbSUyMG1vZGVybnxlbnwxfHx8fDE3NzM4Mzc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CCTV3 =
    "https://images.unsplash.com/photo-1599350686877-382a54114d2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHN1cnZlaWxsYW5jZSUyMHN5c3RlbSUyMG9mZmljZXxlbnwxfHx8fDE3NzM4Mzc2MTR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const HYBRID1 =
    "https://images.unsplash.com/photo-1662601680176-b797a4417c25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGJhdHRlcnklMjBzdG9yYWdlJTIwZW5lcmd5JTIwaW52ZXJ0ZXJ8ZW58MXx8fHwxNzczODM3Njc4fDA&ixlib=rb-4.1.0&q=80&w=1080";

type Category =
    | "All"
    | "Residential Solar"
    | "Commercial Solar"
    | "CCTV Security"
    | "Hybrid Systems";

const categories: Category[] = [
    "All",
    "Residential Solar",
    "Commercial Solar",
    "CCTV Security",
    "Hybrid Systems",
];

interface Project {
    id: number;
    title: string;
    location: string;
    category: Category;
    specs: string;
    img: string;
    year: string;
    highlight: string;
}

const projects: Project[] = [
    {
        id: 1,
        title: "Sharma Residence",
        location: "Sector 50, Noida",
        category: "Residential Solar",
        specs: "5 kW Grid-tied",
        img: SOLAR1,
        year: "2024",
        highlight: "₹4,200/month savings",
    },
    {
        id: 2,
        title: "Green Acres Society",
        location: "Greater Noida West",
        category: "Residential Solar",
        specs: "30 kW Community Solar",
        img: SOLAR3,
        year: "2024",
        highlight: "120 flats powered",
    },
    {
        id: 3,
        title: "ABC Shopping Mall",
        location: "Sector 18, Noida",
        category: "Commercial Solar",
        specs: "50 kW Rooftop",
        img: SOLAR2,
        year: "2023",
        highlight: "₹80,000/month savings",
    },
    {
        id: 4,
        title: "Green Tech Office",
        location: "Cyber City, Gurgaon",
        category: "Commercial Solar",
        specs: "25 kW Grid-Tied",
        img: SOLAR4,
        year: "2023",
        highlight: "LEED certified project",
    },
    {
        id: 5,
        title: "Sunrise School",
        location: "Indirapuram, Ghaziabad",
        category: "Commercial Solar",
        specs: "20 kW + Battery",
        img: SOLAR5,
        year: "2024",
        highlight: "Zero power cuts",
    },
    {
        id: 6,
        title: "XYZ Multi-Specialty Hospital",
        location: "Vaishali, Ghaziabad",
        category: "CCTV Security",
        specs: "32 IP Cameras",
        img: CCTV1,
        year: "2024",
        highlight: "AI face detection",
    },
    {
        id: 7,
        title: "Patel Bungalow Security",
        location: "Sector 30, Noida",
        category: "CCTV Security",
        specs: "8 Camera System",
        img: CCTV2,
        year: "2023",
        highlight: "Remote mobile access",
    },
    {
        id: 8,
        title: "Corporate IT Park",
        location: "Sector 62, Noida",
        category: "CCTV Security",
        specs: "64 PTZ Cameras",
        img: CCTV3,
        year: "2024",
        highlight: "Central control room",
    },
    {
        id: 9,
        title: "Luxury Villa Hybrid",
        location: "Golf Course Ext., Gurgaon",
        category: "Hybrid Systems",
        specs: "10 kW + 20kWh Battery",
        img: HYBRID1,
        year: "2024",
        highlight: "100% power backup",
    },
    {
        id: 10,
        title: "Gupta Residence Solar",
        location: "Indirapuram, Ghaziabad",
        category: "Residential Solar",
        specs: "3 kW Off-Grid",
        img: SOLAR1,
        year: "2023",
        highlight: "₹3,000/month savings",
    },
    {
        id: 11,
        title: "Hotel Golden Star",
        location: "Sector 44, Noida",
        category: "Hybrid Systems",
        specs: "40 kW + Battery Bank",
        img: SOLAR2,
        year: "2023",
        highlight: "ROI in 4 years",
    },
    {
        id: 12,
        title: "Industrial Factory CCTV",
        location: "Dasna, UP",
        category: "CCTV Security",
        specs: "24 Outdoor Cameras",
        img: CCTV1,
        year: "2024",
        highlight: "Night vision coverage",
    },
];

const categoryColors: Record<string, string> = {
    "Residential Solar": "#f59e0b",
    "Commercial Solar": "#10b981",
    "CCTV Security": "#06b6d4",
    "Hybrid Systems": "#8b5cf6",
};

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState<Category>("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const filtered =
        activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

    return (
        <>
            {/* Header */}
            <section
                className="relative py-24 px-6 overflow-hidden"
                aria-label="Projects gallery header">
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse at 60% 50%, rgba(139,92,246,0.12), transparent 60%)",
                    }}
                />
                <div className="max-w-7xl mx-auto relative z-10">
                    <AnimatedSection>
                        <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                            <Link to="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span>/</span>
                            <span style={{ color: "#8b5cf6" }}>Projects</span>
                        </div>
                        <h1
                            className="text-4xl md:text-6xl font-bold text-white mb-5"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Our <span className="gradient-text">Projects</span>
                        </h1>
                        <p className="text-white/60 text-lg max-w-2xl">
                            500+ successful solar and security installations across Madhya Pradesh.
                            Browse our portfolio of residential, commercial, and industrial
                            projects.
                        </p>
                    </AnimatedSection>

                    {/* Stats Strip */}
                    <AnimatedSection delay={0.2}>
                        <div className="flex flex-wrap gap-4 mt-8">
                            {[
                                { label: "Total Projects", value: "500+", color: "#f59e0b" },
                                { label: "Residential Solar", value: "320+", color: "#10b981" },
                                { label: "Commercial Solar", value: "120+", color: "#06b6d4" },
                                { label: "CCTV Installations", value: "200+", color: "#8b5cf6" },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    className="glass rounded-xl px-4 py-3"
                                    style={{ border: `1px solid ${s.color}20` }}>
                                    <div
                                        className="font-bold text-lg font-tech"
                                        style={{ color: s.color }}>
                                        {s.value}
                                    </div>
                                    <div className="text-white/40 text-xs">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* Filter Bar */}
            <section
                className="sticky top-16 z-40 px-6 py-4"
                style={{
                    background: "rgba(5,11,26,0.9)",
                    backdropFilter: "blur(20px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}>
                <div className="max-w-7xl mx-auto">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all"
                                style={{
                                    background:
                                        activeFilter === cat
                                            ? `${cat === "All" ? "#f59e0b" : categoryColors[cat]}20`
                                            : "rgba(255,255,255,0.04)",
                                    color:
                                        activeFilter === cat
                                            ? cat === "All"
                                                ? "#f59e0b"
                                                : categoryColors[cat]
                                            : "rgba(255,255,255,0.5)",
                                    border:
                                        activeFilter === cat
                                            ? `1px solid ${cat === "All" ? "#f59e0b" : categoryColors[cat]}40`
                                            : "1px solid rgba(255,255,255,0.06)",
                                }}>
                                {cat}
                                {cat !== "All" && (
                                    <span
                                        className="text-xs px-1.5 py-0.5 rounded-full"
                                        style={{ background: "rgba(255,255,255,0.1)" }}>
                                        {projects.filter((p) => p.category === cat).length}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="relative z-10 py-12 px-6" aria-label="Projects grid">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                        layout>
                        <AnimatePresence mode="popLayout">
                            {filtered.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    className="project-card rounded-2xl overflow-hidden group cursor-pointer"
                                    style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                                    onClick={() => setSelectedProject(project)}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`View project: ${project.title}`}
                                    onKeyDown={(e) =>
                                        e.key === "Enter" && setSelectedProject(project)
                                    }>
                                    <div className="relative overflow-hidden h-52">
                                        <img
                                            src={project.img}
                                            alt={project.title}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                        {/* Overlay */}
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                background:
                                                    "linear-gradient(to top, rgba(5,11,26,0.95) 0%, rgba(5,11,26,0.3) 50%, transparent 100%)",
                                                opacity: 0.7,
                                                transition: "opacity 0.3s",
                                            }}
                                            className="group-hover:opacity-100"
                                        />
                                        {/* Category badge */}
                                        <div
                                            className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
                                            style={{
                                                background: `${categoryColors[project.category] || "#f59e0b"}20`,
                                                color:
                                                    categoryColors[project.category] || "#f59e0b",
                                                border: `1px solid ${categoryColors[project.category] || "#f59e0b"}40`,
                                                backdropFilter: "blur(10px)",
                                            }}>
                                            {project.category}
                                        </div>
                                        {/* Hover view icon */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div
                                                className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                                                style={{ background: "rgba(245,158,11,0.8)" }}>
                                                <FiEye size={18} />
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="p-4"
                                        style={{ background: "rgba(5,11,26,0.97)" }}>
                                        <h3 className="text-white font-semibold text-sm mb-1">
                                            {project.title}
                                        </h3>
                                        <p className="text-white/40 text-xs mb-2">
                                            {project.location}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span
                                                className="text-xs px-2 py-0.5 rounded-full"
                                                style={{
                                                    background: "rgba(255,255,255,0.06)",
                                                    color: "rgba(255,255,255,0.5)",
                                                }}>
                                                {project.specs}
                                            </span>
                                            <span
                                                className="text-xs font-semibold"
                                                style={{
                                                    color:
                                                        categoryColors[project.category] ||
                                                        "#f59e0b",
                                                }}>
                                                {project.highlight}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {filtered.length === 0 && (
                        <div className="text-center py-20 text-white/40">No projects found</div>
                    )}
                </div>
            </section>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        style={{ background: "rgba(5,11,26,0.9)", backdropFilter: "blur(10px)" }}>
                        <motion.div
                            className="glass-strong rounded-3xl overflow-hidden max-w-lg w-full"
                            style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 30 }}
                            onClick={(e) => e.stopPropagation()}>
                            <div className="relative h-56">
                                <img
                                    src={selectedProject.img}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        background:
                                            "linear-gradient(to top, rgba(5,11,26,0.9), transparent)",
                                    }}
                                />
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-white/70 hover:text-white"
                                    style={{ background: "rgba(0,0,0,0.4)" }}
                                    aria-label="Close project detail">
                                    ✕
                                </button>
                                <div className="absolute bottom-4 left-4">
                                    <span
                                        className="px-2.5 py-1 rounded-full text-xs font-semibold"
                                        style={{
                                            background: `${categoryColors[selectedProject.category]}30`,
                                            color: categoryColors[selectedProject.category],
                                            border: `1px solid ${categoryColors[selectedProject.category]}40`,
                                        }}>
                                        {selectedProject.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3
                                    className="text-white text-xl font-bold mb-1"
                                    style={{ fontFamily: "var(--font-orbitron)" }}>
                                    {selectedProject.title}
                                </h3>
                                <p className="text-white/50 text-sm mb-4">
                                    {selectedProject.location} · {selectedProject.year}
                                </p>
                                <div className="grid grid-cols-2 gap-3 mb-5">
                                    <div
                                        className="glass rounded-xl p-3"
                                        style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                        <div className="text-xs text-white/40 mb-1">System</div>
                                        <div className="text-white text-sm font-semibold">
                                            {selectedProject.specs}
                                        </div>
                                    </div>
                                    <div
                                        className="glass rounded-xl p-3"
                                        style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                        <div className="text-xs text-white/40 mb-1">Highlight</div>
                                        <div
                                            className="font-semibold text-sm"
                                            style={{
                                                color: categoryColors[selectedProject.category],
                                            }}>
                                            {selectedProject.highlight}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link
                                        to="/contact"
                                        onClick={() => setSelectedProject(null)}
                                        className="btn-solar flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold">
                                        Get Similar Project
                                    </Link>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white transition-colors"
                                        style={{ background: "rgba(255,255,255,0.05)" }}>
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* CTA */}
            <section className="py-16 px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <AnimatedSection>
                        <div
                            className="glass rounded-3xl p-10"
                            style={{ border: "1px solid rgba(245,158,11,0.15)" }}>
                            <h3
                                className="text-2xl font-bold text-white mb-3"
                                style={{ fontFamily: "var(--font-orbitron)" }}>
                                Want a Project Like This?
                            </h3>
                            <p className="text-white/55 mb-6 text-sm">
                                Get a free site survey and custom quote for your home or business
                            </p>
                            <Link
                                to="/contact"
                                className="btn-solar inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-white font-semibold">
                                Start Your Project <FiArrowRight />
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </>
    );
}

