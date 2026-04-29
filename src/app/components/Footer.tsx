import { Link } from "react-router";
import { motion } from "motion/react";
import { FiPhone, FiMail, FiMapPin, FiArrowUp } from "react-icons/fi";
import { MdSolarPower } from "react-icons/md";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Projects", path: "/projects" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
];

const services = [
    "Solar Panel Installation",
    "CCTV & Surveillance",
    "Solar Water Heater",
    "Annual Maintenance",
    "Hybrid Systems",
    "Commercial Solar",
];

const socialLinks = [
    { icon: FaFacebook, href: "https://facebook.com", label: "Facebook", color: "#1877F2" },
    { icon: FaInstagram, href: "https://instagram.com", label: "Instagram", color: "#E4405F" },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter", color: "#1DA1F2" },
    { icon: FaYoutube, href: "https://youtube.com", label: "YouTube", color: "#FF0000" },
];

export function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.5)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.3)" : "#64748b";
    const txtVFaint = isDark ? "rgba(255,255,255,0.2)" : "#94a3b8";
    const divider = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)";
    const linkHov = isDark ? "#f59e0b" : "#d97706";
    const linkHovC = isDark ? "#22d3ee" : "#0891b2";
    const iconBtn = isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.06)";
    const iconBdr = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.10)";

    return (
        <footer
            aria-label="Site footer"
            style={{
                background: isDark
                    ? "linear-gradient(to bottom, rgba(3,7,26,0.0) 0%, rgba(2,5,18,1) 10%)"
                    : "linear-gradient(to bottom, rgba(238,242,255,0) 0%, #dde4f5 10%)",
                borderTop: `1px solid ${divider}`,
                position: "relative",
                zIndex: 10,
            }}>
            {/* Top gradient line */}
            <div
                style={{
                    height: 2,
                    background:
                        "linear-gradient(90deg, transparent, #f59e0b 20%, #06b6d4 50%, #8b5cf6 80%, transparent)",
                    boxShadow: "0 0 20px rgba(245,158,11,0.3), 0 0 40px rgba(6,182,212,0.15)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                                <MdSolarPower size={22} className="text-white" />
                            </div>
                            <div>
                                <div
                                    className="font-tech text-base"
                                    style={{
                                        fontFamily: "var(--font-orbitron)",
                                        fontWeight: 700,
                                        color: txt,
                                    }}>
                                    VINAYAK <span className="gradient-text-solar">SOLAR</span>
                                </div>
                                <div
                                    style={{
                                        fontSize: "0.65rem",
                                        color: txtVFaint,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.1em",
                                    }}>
                                    System & Security
                                </div>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-5" style={{ color: txtMuted }}>
                            Leading provider of solar energy and CCTV security solutions. Empowering
                            homes and businesses with clean energy and smart security across India.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg transition-all"
                                    style={{
                                        background: iconBtn,
                                        border: `1px solid ${iconBdr}`,
                                        color: txtMuted,
                                    }}
                                    whileHover={{ scale: 1.1, color: social.color }}
                                    whileTap={{ scale: 0.9 }}>
                                    <social.icon size={15} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3
                            className="font-semibold mb-5 text-sm uppercase tracking-wider"
                            style={{ color: txt }}>
                            Quick Links
                        </h3>
                        <ul className="space-y-3 ">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm flex  items-center gap-2 group transition-colors"
                                        style={{ color: txtMuted }}
                                        onMouseEnter={(e) =>
                                            ((e.currentTarget as HTMLElement).style.color = linkHov)
                                        }
                                        onMouseLeave={(e) =>
                                            ((e.currentTarget as HTMLElement).style.color =
                                                txtMuted)
                                        }>
                                        <span className="w-1 h-1 rounded-full bg-amber-400/50 group-hover:bg-amber-400 transition-colors shrink-0 " />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3
                            className="font-semibold mb-5 text-sm uppercase tracking-wider"
                            style={{ color: txt }}>
                            Our Services
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link
                                        to="/services"
                                        className="text-sm flex items-center gap-2 group transition-colors"
                                        style={{ color: txtMuted }}
                                        onMouseEnter={(e) =>
                                            ((e.currentTarget as HTMLElement).style.color =
                                                linkHovC)
                                        }
                                        onMouseLeave={(e) =>
                                            ((e.currentTarget as HTMLElement).style.color =
                                                txtMuted)
                                        }>
                                        <span className="w-1 h-1 rounded-full bg-cyan-400/50 group-hover:bg-cyan-400 transition-colors shrink-0" />
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3
                            className="font-semibold mb-5 text-sm uppercase tracking-wider"
                            style={{ color: txt }}>
                            Contact Us
                        </h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="tel:+919876543210"
                                    className="flex items-start gap-3 text-sm transition-colors"
                                    style={{ color: txtMuted }}>
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                                        style={{ background: "rgba(245,158,11,0.15)" }}>
                                        <FiPhone size={13} style={{ color: "#f59e0b" }} />
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                color: txtFaint,
                                                fontSize: "0.7rem",
                                                marginBottom: 2,
                                            }}>
                                            Call Us
                                        </div>
                                        +91 98765 43210
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:info@vinayaksolarsystem.in"
                                    className="flex items-start gap-3 text-sm transition-colors"
                                    style={{ color: txtMuted }}>
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                                        style={{ background: "rgba(6,182,212,0.15)" }}>
                                        <FiMail size={13} style={{ color: "#06b6d4" }} />
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                color: txtFaint,
                                                fontSize: "0.7rem",
                                                marginBottom: 2,
                                            }}>
                                            Email
                                        </div>
                                        info@vinayaksolarsystem.in
                                    </div>
                                </a>
                            </li>
                            <li>
                                <div
                                    className="flex items-start gap-3 text-sm"
                                    style={{ color: txtMuted }}>
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                                        style={{ background: "rgba(139,92,246,0.15)" }}>
                                        <FiMapPin size={13} style={{ color: "#8b5cf6" }} />
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                color: txtFaint,
                                                fontSize: "0.7rem",
                                                marginBottom: 2,
                                            }}>
                                            Address
                                        </div>
                                        123 Solar Street, Sector 15,
                                        <br />
                                        Noida, UP 201301
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
                    style={{ borderTop: `1px solid ${divider}` }}>
                    <p style={{ color: txtFaint, fontSize: "0.75rem" }}>
                        © {new Date().getFullYear()} Vinayak Solar System & Security. All rights
                        reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            to="/privacy"
                            className="text-xs transition-colors"
                            style={{ color: txtFaint }}
                            onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLElement).style.color = txtMuted)
                            }
                            onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLElement).style.color = txtFaint)
                            }>
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms"
                            className="text-xs transition-colors"
                            style={{ color: txtFaint }}
                            onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLElement).style.color = txtMuted)
                            }
                            onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLElement).style.color = txtFaint)
                            }>
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll to top button */}
            <motion.button
                onClick={scrollToTop}
                className="fixed bottom-6 right-6 w-11 h-11 flex items-center justify-center rounded-xl z-50"
                style={{
                    background: "linear-gradient(135deg, #f59e0b, #f97316)",
                    boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
                }}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Scroll to top">
                <FiArrowUp size={18} className="text-white" />
            </motion.button>
        </footer>
    );
}

