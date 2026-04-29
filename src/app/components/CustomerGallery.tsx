import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiMapPin, FiCalendar, FiX, FiZoomIn } from "react-icons/fi";
import { MdSolarPower, MdVerified } from "react-icons/md";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useTheme } from "../context/ThemeContext";

const installations = [
    {
        img: "Images/customer_img/cs_1.jpg",
        name: "Kharwa Kalan Installation",
        location: "Jf7c+p9c, Mandawal Rd, Kharwa Kalan, MP 457119",
        city: "Kharwa Kalan, Madhya Pradesh",
        date: "22 Mar 2025",
        capacity: "3 kW",
        type: "Ground Mount",
        lat: "23.6143°N",
        lon: "75.4707°E",
    },
    {
        img: "Images/customer_img/cs_1.jpg",
        name: "Kharwa Kalan Installation II",
        location: "Jf8f+94v, Mandawal Rd, Kharwa Kalan, MP 457119",
        city: "Kharwa Kalan, Madhya Pradesh",
        date: "22 Mar 2025",
        capacity: "3 kW",
        type: "Ground Mount",
        lat: "23.6154°N",
        lon: "75.4727°E",
    },
    {
        img: "Images/customer_img/cs_1.jpg",
        name: "Nagda Residential",
        location: "Ccxg+wpg, Indu Colony, Nagda, MP 456335",
        city: "Nagda, Madhya Pradesh",
        date: "30 Sep 2025",
        capacity: "2 kW",
        type: "Rooftop",
        lat: "23.4496°N",
        lon: "75.4270°E",
    },
    {
        img: "Images/customer_img/cs_1.jpg",
        name: "Nagda Birlagram",
        location: "405, Birlagram, Dayanand Colony, Nagda, MP 456331",
        city: "Nagda, Madhya Pradesh",
        date: "23 Jul 2025",
        capacity: "2 kW",
        type: "Rooftop",
        lat: "23.4615°N",
        lon: "75.4211°E",
    },
];

export function CustomerGallery() {
    const [selected, setSelected] = useState<number | null>(null);
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.6)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.4)" : "#64748b";
    const cardBg = isDark ? "rgba(3,7,26,0.90)" : "rgba(238,242,255,0.97)";
    const cardBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.10)";

    return (
        <section className="relative z-10 py-20 px-6" aria-label="Customer installations">
            <div className="max-w-7xl mx-auto">
                <AnimatedSection className="text-center mb-14">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-sm"
                        style={{
                            background: "rgba(16,185,129,0.1)",
                            border: "1px solid rgba(16,185,129,0.25)",
                            color: "#10b981",
                        }}>
                        <MdVerified size={15} /> Real Customer Installations
                    </div>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-orbitron)", color: txt }}>
                        Our Happy <span className="gradient-text-solar">Customers</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: txtMuted }}>
                        GPS-verified solar installations across Madhya Pradesh — real projects, real
                        savings
                    </p>
                </AnimatedSection>

                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {installations.map((inst, i) => (
                        <StaggerItem key={inst.name}>
                            <motion.div
                                className="rounded-2xl overflow-hidden cursor-pointer group"
                                style={{ border: `1px solid ${cardBdr}`, background: cardBg }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                                onClick={() => setSelected(i)}>
                                {/* Photo */}
                                <div className="relative overflow-hidden aspect-3/4">
                                    <img
                                        src={inst.img}
                                        alt={inst.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    {/* Overlay on hover */}
                                    <div
                                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        style={{ background: "rgba(3,7,26,0.55)" }}>
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center"
                                            style={{ background: "rgba(245,158,11,0.9)" }}>
                                            <FiZoomIn size={20} className="text-white" />
                                        </div>
                                    </div>
                                    {/* Type badge */}
                                    <div
                                        className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-medium"
                                        style={{
                                            background: "rgba(245,158,11,0.9)",
                                            color: "#0f172a",
                                        }}>
                                        {inst.type}
                                    </div>
                                    {/* Capacity badge */}
                                    <div
                                        className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-bold"
                                        style={{
                                            background: "rgba(16,185,129,0.9)",
                                            color: "#fff",
                                        }}>
                                        <MdSolarPower className="inline mr-1" size={11} />
                                        {inst.capacity}
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    <h3
                                        className="font-semibold text-sm mb-2"
                                        style={{ color: txt }}>
                                        {inst.name}
                                    </h3>
                                    <div className="flex items-start gap-1.5 mb-1.5">
                                        <FiMapPin
                                            size={11}
                                            style={{
                                                color: "#f59e0b",
                                                marginTop: 2,
                                                flexShrink: 0,
                                            }}
                                        />
                                        <span
                                            className="text-xs leading-snug"
                                            style={{ color: txtFaint }}>
                                            {inst.city}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <FiCalendar
                                            size={11}
                                            style={{ color: "#06b6d4", flexShrink: 0 }}
                                        />
                                        <span className="text-xs" style={{ color: txtFaint }}>
                                            {inst.date}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Lightbox */}
                <AnimatePresence>
                    {selected !== null && (
                        <motion.div
                            className="fixed inset-0 z-100 flex items-center justify-center p-4"
                            style={{
                                background: "rgba(3,7,26,0.92)",
                                backdropFilter: "blur(16px)",
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelected(null)}>
                            <motion.div
                                className="relative max-w-lg w-full rounded-3xl overflow-hidden"
                                style={{ border: "1px solid rgba(245,158,11,0.3)" }}
                                initial={{ scale: 0.85, y: 30 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.85, y: 30 }}
                                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                                onClick={(e) => e.stopPropagation()}>
                                <img
                                    src={installations[selected].img}
                                    alt={installations[selected].name}
                                    className="w-full"
                                    style={{
                                        maxHeight: "65vh",
                                        objectFit: "contain",
                                        background: "#000",
                                    }}
                                />
                                <div className="p-5" style={{ background: "rgba(3,7,26,0.97)" }}>
                                    <h3 className="font-bold text-white text-lg mb-1">
                                        {installations[selected].name}
                                    </h3>
                                    <div className="flex items-start gap-2 mb-1">
                                        <FiMapPin
                                            size={13}
                                            className="text-amber-400 mt-0.5 shrink-0"
                                        />
                                        <p className="text-white/60 text-sm">
                                            {installations[selected].location}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-3 mt-3 text-xs text-white/50">
                                        <span>📅 {installations[selected].date}</span>
                                        <span>⚡ {installations[selected].capacity} System</span>
                                        <span>
                                            📍 {installations[selected].lat},{" "}
                                            {installations[selected].lon}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelected(null)}
                                    className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full"
                                    style={{ background: "rgba(0,0,0,0.6)" }}
                                    aria-label="Close">
                                    <FiX size={16} className="text-white" />
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

