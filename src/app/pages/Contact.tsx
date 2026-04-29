import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
    FiPhone,
    FiMail,
    FiMapPin,
    FiClock,
    FiSend,
    FiCheckCircle,
    FiAlertCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../components/AnimatedSection";

interface FormData {
    name: string;
    phone: string;
    email: string;
    service: string;
    city: string;
    message: string;
}

const initialForm: FormData = {
    name: "",
    phone: "",
    email: "",
    service: "",
    city: "",
    message: "",
};

const faqs = [
    {
        q: "What is the cost of a 3 kW solar system?",
        a: "A 3 kW system typically costs ₹1.2–1.5 lakhs before subsidy. With PM Surya Ghar subsidy (30–40%), net cost is ₹72,000–1,05,000. ROI is typically 3–4 years.",
    },
    {
        q: "How long does solar installation take?",
        a: "Most residential systems are installed in 1–2 days. Larger commercial projects take 3–7 days. Net metering application takes 2–4 weeks with DISCOM.",
    },
    {
        q: "Do you provide installation in my city?",
        a: "We currently serve Noida, Greater Noida, Gurgaon, Faridabad, Ghaziabad, Delhi, Meerut, and nearby areas. Contact us to confirm your location.",
    },
    {
        q: "What warranty do you provide?",
        a: "Solar panels carry 25-year performance warranty. Inverters have 5-year warranty. Our installation workmanship warranty is 5 years. CCTV systems have 1–2 years.",
    },
    {
        q: "Can I get a solar system without battery?",
        a: "Yes! Grid-tied systems (without battery) are most popular as they are cheaper. Power is exported to the grid and you earn credits. Battery backup is optional.",
    },
    {
        q: "How do I apply for PM Surya Ghar subsidy?",
        a: "We handle the complete subsidy application process on your behalf — from registration on the national portal to final disbursement. No extra charges.",
    },
];

export default function Contact() {
    const [form, setForm] = useState<FormData>(initialForm);
    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const validate = () => {
        const newErrors: Partial<FormData> = {};
        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.trim()))
            newErrors.phone = "Valid 10-digit mobile required";
        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            newErrors.email = "Invalid email format";
        if (!form.service) newErrors.service = "Please select a service";
        if (!form.city.trim()) newErrors.city = "City is required";
        return newErrors;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setStatus("submitting");
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1500));
        setStatus("success");
        setForm(initialForm);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormData]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    return (
        <>
            {/* Header */}
            <section
                className="relative py-24 px-6 overflow-hidden"
                aria-label="Contact page header">
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "radial-gradient(ellipse at 70% 50%, rgba(245,158,11,0.1), transparent 60%)",
                    }}
                />
                <div className="max-w-7xl mx-auto relative z-10">
                    <AnimatedSection>
                        <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                            <Link to="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-amber-400">Contact</span>
                        </div>
                        <h1
                            className="text-4xl md:text-6xl font-bold text-white mb-5"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Get In <span className="gradient-text-solar">Touch</span>
                        </h1>
                        <p className="text-white/60 text-lg max-w-2xl">
                            Ready to go solar or need a security upgrade? Our experts are available
                            6 days a week for free consultations.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Contact Layout */}
            <section className="relative z-10 py-12 px-6" aria-label="Contact details and form">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                        {/* Left: Contact Info */}
                        <div className="lg:col-span-2 space-y-5">
                            <AnimatedSection direction="left">
                                <h2
                                    className="text-2xl font-bold text-white mb-6"
                                    style={{ fontFamily: "var(--font-orbitron)" }}>
                                    Contact <span className="gradient-text-solar">Details</span>
                                </h2>
                            </AnimatedSection>

                            <StaggerContainer className="space-y-4">
                                {[
                                    {
                                        icon: FiPhone,
                                        label: "Call / WhatsApp",
                                        value: "+91 98765 43210",
                                        subvalue: "+91 87654 32109 (Sales)",
                                        href: "tel:+919876543210",
                                        color: "#f59e0b",
                                    },
                                    {
                                        icon: FiMail,
                                        label: "Email Us",
                                        value: "info@vinayaksolarsystem.in",
                                        subvalue: "sales@vinayaksolarsystem.in",
                                        href: "mailto:info@vinayaksolarsystem.in",
                                        color: "#06b6d4",
                                    },
                                    {
                                        icon: FiMapPin,
                                        label: "Visit Our Office",
                                        value: "123 Solar Street, Sector 15",
                                        subvalue: "Noida, Uttar Pradesh - 201301",
                                        href: "https://maps.google.com/?q=Noida,UP",
                                        color: "#8b5cf6",
                                    },
                                    {
                                        icon: FiClock,
                                        label: "Business Hours",
                                        value: "Mon–Sat: 9:00 AM – 6:00 PM",
                                        subvalue: "Emergency: 24/7 (AMC clients)",
                                        href: null,
                                        color: "#10b981",
                                    },
                                ].map((item, i) => (
                                    <StaggerItem key={i}>
                                        <div
                                            className="glass rounded-2xl p-5 flex items-start gap-4"
                                            style={{ border: `1px solid ${item.color}15` }}>
                                            <div
                                                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                                style={{
                                                    background: `${item.color}20`,
                                                    color: item.color,
                                                }}>
                                                <item.icon size={18} />
                                            </div>
                                            <div>
                                                <div className="text-white/40 text-xs mb-1">
                                                    {item.label}
                                                </div>
                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className="text-white font-semibold text-sm hover:text-amber-400 transition-colors block">
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <div className="text-white font-semibold text-sm">
                                                        {item.value}
                                                    </div>
                                                )}
                                                <div className="text-white/40 text-xs mt-0.5">
                                                    {item.subvalue}
                                                </div>
                                            </div>
                                        </div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>

                            {/* WhatsApp CTA */}
                            <AnimatedSection delay={0.3}>
                                <a
                                    href="https://wa.me/919876543210?text=Hello%2C%20I%20need%20a%20solar%20quote"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full py-3.5 rounded-2xl font-semibold text-sm text-white transition-all"
                                    style={{
                                        background: "linear-gradient(135deg, #25D366, #128C7E)",
                                        boxShadow: "0 4px 20px rgba(37,211,102,0.3)",
                                    }}
                                    onMouseEnter={(e) =>
                                        ((e.currentTarget as HTMLElement).style.transform =
                                            "translateY(-2px)")
                                    }
                                    onMouseLeave={(e) =>
                                        ((e.currentTarget as HTMLElement).style.transform =
                                            "translateY(0)")
                                    }>
                                    <FaWhatsapp size={20} />
                                    Chat on WhatsApp
                                </a>
                            </AnimatedSection>

                            {/* Service Areas */}
                            <AnimatedSection delay={0.4}>
                                <div
                                    className="glass rounded-2xl p-5"
                                    style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                    <div className="text-white font-semibold text-sm mb-3">
                                        Service Areas
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "Noida",
                                            "Greater Noida",
                                            "Gurgaon",
                                            "Faridabad",
                                            "Ghaziabad",
                                            "Delhi",
                                            "Meerut",
                                            "Agra",
                                        ].map((city) => (
                                            <span
                                                key={city}
                                                className="text-xs px-2.5 py-1 rounded-full text-white/60"
                                                style={{
                                                    background: "rgba(255,255,255,0.05)",
                                                    border: "1px solid rgba(255,255,255,0.08)",
                                                }}>
                                                {city}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Right: Form */}
                        <div className="lg:col-span-3">
                            <AnimatedSection direction="right">
                                <div
                                    className="glass-medium rounded-3xl p-8"
                                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                                    <h2
                                        className="text-2xl font-bold text-white mb-2"
                                        style={{ fontFamily: "var(--font-orbitron)" }}>
                                        Send an Enquiry
                                    </h2>
                                    <p className="text-white/50 text-sm mb-6">
                                        We'll respond within 2 hours on business days
                                    </p>

                                    <AnimatePresence mode="wait">
                                        {status === "success" ? (
                                            <motion.div
                                                key="success"
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="text-center py-10">
                                                <div
                                                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                                                    style={{
                                                        background: "rgba(16,185,129,0.15)",
                                                        border: "1px solid rgba(16,185,129,0.3)",
                                                    }}>
                                                    <FiCheckCircle
                                                        size={28}
                                                        style={{ color: "#10b981" }}
                                                    />
                                                </div>
                                                <h3 className="text-white font-bold text-xl mb-2">
                                                    Enquiry Sent Successfully!
                                                </h3>
                                                <p className="text-white/55 text-sm mb-6">
                                                    Our team will contact you within 2 hours to
                                                    discuss your requirements.
                                                </p>
                                                <button
                                                    onClick={() => setStatus("idle")}
                                                    className="btn-solar px-6 py-2.5 rounded-xl text-white text-sm font-semibold">
                                                    Send Another Enquiry
                                                </button>
                                            </motion.div>
                                        ) : (
                                            <motion.form
                                                key="form"
                                                onSubmit={handleSubmit}
                                                className="space-y-4"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                noValidate>
                                                {/* Name + Phone */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div>
                                                        <label
                                                            className="text-white/60 text-xs mb-1.5 block"
                                                            htmlFor="name">
                                                            Full Name *
                                                        </label>
                                                        <input
                                                            id="name"
                                                            name="name"
                                                            type="text"
                                                            value={form.name}
                                                            onChange={handleChange}
                                                            placeholder="Enter your full name"
                                                            className="form-input"
                                                            required
                                                            aria-invalid={!!errors.name}
                                                            aria-describedby={
                                                                errors.name
                                                                    ? "name-error"
                                                                    : undefined
                                                            }
                                                        />
                                                        {errors.name && (
                                                            <p
                                                                id="name-error"
                                                                className="text-xs text-red-400 mt-1 flex items-center gap-1">
                                                                <FiAlertCircle size={11} />
                                                                {errors.name}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <label
                                                            className="text-white/60 text-xs mb-1.5 block"
                                                            htmlFor="phone">
                                                            Mobile Number *
                                                        </label>
                                                        <input
                                                            id="phone"
                                                            name="phone"
                                                            type="tel"
                                                            value={form.phone}
                                                            onChange={handleChange}
                                                            placeholder="10-digit mobile number"
                                                            className="form-input"
                                                            required
                                                            aria-invalid={!!errors.phone}
                                                            aria-describedby={
                                                                errors.phone
                                                                    ? "phone-error"
                                                                    : undefined
                                                            }
                                                        />
                                                        {errors.phone && (
                                                            <p
                                                                id="phone-error"
                                                                className="text-xs text-red-400 mt-1 flex items-center gap-1">
                                                                <FiAlertCircle size={11} />
                                                                {errors.phone}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Email + City */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div>
                                                        <label
                                                            className="text-white/60 text-xs mb-1.5 block"
                                                            htmlFor="email">
                                                            Email Address
                                                        </label>
                                                        <input
                                                            id="email"
                                                            name="email"
                                                            type="email"
                                                            value={form.email}
                                                            onChange={handleChange}
                                                            placeholder="Optional"
                                                            className="form-input"
                                                            aria-invalid={!!errors.email}
                                                        />
                                                        {errors.email && (
                                                            <p className="text-xs text-red-400 mt-1">
                                                                {errors.email}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <label
                                                            className="text-white/60 text-xs mb-1.5 block"
                                                            htmlFor="city">
                                                            City *
                                                        </label>
                                                        <input
                                                            id="city"
                                                            name="city"
                                                            type="text"
                                                            value={form.city}
                                                            onChange={handleChange}
                                                            placeholder="Your city"
                                                            className="form-input"
                                                            required
                                                            aria-invalid={!!errors.city}
                                                        />
                                                        {errors.city && (
                                                            <p className="text-xs text-red-400 mt-1">
                                                                {errors.city}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Service */}
                                                <div>
                                                    <label
                                                        className="text-white/60 text-xs mb-1.5 block"
                                                        htmlFor="service">
                                                        Service Required *
                                                    </label>
                                                    <select
                                                        id="service"
                                                        name="service"
                                                        value={form.service}
                                                        onChange={handleChange}
                                                        className="form-input"
                                                        required
                                                        style={{
                                                            cursor: "pointer",
                                                            appearance: "none",
                                                        }}
                                                        aria-invalid={!!errors.service}>
                                                        <option
                                                            value=""
                                                            disabled
                                                            style={{ background: "#050b1a" }}>
                                                            Select a service
                                                        </option>
                                                        <option
                                                            value="residential-solar"
                                                            style={{ background: "#050b1a" }}>
                                                            Residential Solar (1–10 kW)
                                                        </option>
                                                        <option
                                                            value="commercial-solar"
                                                            style={{ background: "#050b1a" }}>
                                                            Commercial Solar (10+ kW)
                                                        </option>
                                                        <option
                                                            value="hybrid-solar"
                                                            style={{ background: "#050b1a" }}>
                                                            Hybrid Solar + Battery
                                                        </option>
                                                        <option
                                                            value="cctv-home"
                                                            style={{ background: "#050b1a" }}>
                                                            Home CCTV Installation
                                                        </option>
                                                        <option
                                                            value="cctv-business"
                                                            style={{ background: "#050b1a" }}>
                                                            Business CCTV Installation
                                                        </option>
                                                        <option
                                                            value="amc"
                                                            style={{ background: "#050b1a" }}>
                                                            AMC / Maintenance
                                                        </option>
                                                        <option
                                                            value="other"
                                                            style={{ background: "#050b1a" }}>
                                                            Other
                                                        </option>
                                                    </select>
                                                    {errors.service && (
                                                        <p className="text-xs text-red-400 mt-1">
                                                            {errors.service}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Message */}
                                                <div>
                                                    <label
                                                        className="text-white/60 text-xs mb-1.5 block"
                                                        htmlFor="message">
                                                        Additional Details
                                                    </label>
                                                    <textarea
                                                        id="message"
                                                        name="message"
                                                        value={form.message}
                                                        onChange={handleChange}
                                                        rows={4}
                                                        placeholder="Tell us about your property, current electricity bill, number of cameras needed, etc."
                                                        className="form-input resize-none"
                                                    />
                                                </div>

                                                {/* Submit */}
                                                <button
                                                    type="submit"
                                                    disabled={status === "submitting"}
                                                    className="btn-solar w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-white font-semibold text-base"
                                                    style={{
                                                        opacity: status === "submitting" ? 0.7 : 1,
                                                    }}>
                                                    {status === "submitting" ? (
                                                        <>
                                                            <div
                                                                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                                                                style={{
                                                                    animation:
                                                                        "spin 1s linear infinite",
                                                                }}
                                                            />
                                                            Sending...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FiSend size={16} />
                                                            Send Enquiry
                                                        </>
                                                    )}
                                                </button>
                                                <p className="text-center text-white/30 text-xs">
                                                    We never share your info. Free consultation, no
                                                    obligation.
                                                </p>
                                            </motion.form>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Maps Embed */}
            <section className="relative z-10 py-10 px-6" aria-label="Office location map">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection>
                        <div
                            className="rounded-3xl overflow-hidden"
                            style={{ border: "1px solid rgba(255,255,255,0.08)", height: "400px" }}>
                            <iframe
                                title="Vinayak Solar System Office Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.3910!3d28.5355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzA3LjgiTiA3N8KwMjMnMjcuNiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            {/* FAQ */}
            <section className="relative z-10 py-16 px-6" aria-label="Frequently asked questions">
                <div className="max-w-3xl mx-auto">
                    <AnimatedSection className="text-center mb-10">
                        <h2
                            className="text-3xl font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}>
                            Frequently Asked <span className="gradient-text-solar">Questions</span>
                        </h2>
                    </AnimatedSection>

                    <div className="space-y-3">
                        {faqs.map((faq, i) => (
                            <AnimatedSection key={i} delay={i * 0.05}>
                                <div
                                    className="glass rounded-2xl overflow-hidden"
                                    style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between gap-3 p-5 text-left"
                                        aria-expanded={openFaq === i}>
                                        <span className="text-white font-medium text-sm pr-4">
                                            {faq.q}
                                        </span>
                                        <motion.span
                                            animate={{ rotate: openFaq === i ? 45 : 0 }}
                                            className="text-amber-400 text-xl shrink-0 font-light">
                                            +
                                        </motion.span>
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}>
                                                <div
                                                    className="px-5 pb-5 text-white/55 text-sm leading-relaxed"
                                                    style={{
                                                        borderTop:
                                                            "1px solid rgba(255,255,255,0.05)",
                                                    }}>
                                                    <div className="pt-4">{faq.a}</div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </>
    );
}
