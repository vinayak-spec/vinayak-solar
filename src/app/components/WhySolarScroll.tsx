import { useRef } from "react";
import { motion } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import { AnimatedSection } from "./AnimatedSection";
import { BsSun, BsLightningCharge, BsBatteryFull } from "react-icons/bs";
import { FiDollarSign, FiShield, FiTool, FiZap } from "react-icons/fi";
import { MdSolarPower, MdVerified, MdNaturePeople } from "react-icons/md";
import { HiOutlineCurrencyRupee } from "react-icons/hi";

interface SolarCard {
    icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
    label: string;
    sublabel: string;
}

const whySolarCards: SolarCard[] = [
    {
        icon: HiOutlineCurrencyRupee,
        label: "Sell Surplus Energy",
        sublabel: "Earn via net metering",
    },
    { icon: MdNaturePeople, label: "Eco Friendly", sublabel: "Zero carbon footprint" },
    { icon: MdVerified, label: "Govt. Support", sublabel: "Up to ₹78,000 subsidy" },
    { icon: FiTool, label: "Zero Maintenance", sublabel: "Self-cleaning panels" },
    { icon: FiDollarSign, label: "Save on Bills", sublabel: "Up to 90% reduction" },
    { icon: BsLightningCharge, label: "Clean Energy", sublabel: "Renewable power 24/7" },
    { icon: BsBatteryFull, label: "Long Life", sublabel: "25-year performance" },
    { icon: BsSun, label: "Net Metering", sublabel: "Grid buy-back credits" },
    { icon: MdNaturePeople, label: "Go Green", sublabel: "Plant 154 trees/kW" },
    { icon: FiZap, label: "Energy Freedom", sublabel: "Independent power" },
];

const whyChooseCards: SolarCard[] = [
    { icon: MdSolarPower, label: "Customised Design", sublabel: "Tailored to your roof" },
    { icon: BsSun, label: "Expertise in Solar", sublabel: "8+ years experience" },
    { icon: FiShield, label: "Top-notch Quality", sublabel: "Tier-1 panels only" },
    { icon: HiOutlineCurrencyRupee, label: "Best Service", sublabel: "24/7 tech support" },
    { icon: FiZap, label: "Fast Installation", sublabel: "Done in 1–2 days" },
    { icon: MdVerified, label: "Certified Team", sublabel: "MNRE empaneled" },
    { icon: FiDollarSign, label: "Affordable EMI", sublabel: "0% finance options" },
    { icon: FiTool, label: "AMC Included", sublabel: "Free first-year care" },
];

interface HorizontalScrollSectionProps {
    title: string;
    cards: SolarCard[];
    accentColor?: string;
}

function HorizontalScrollSection({
    title,
    cards,
    accentColor = "#f59e0b",
}: HorizontalScrollSectionProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const { isDark } = useTheme();

    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtFaint = isDark ? "rgba(255,255,255,0.45)" : "#64748b";
    const cardBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.04)";
    const cardBdr = isDark ? "rgba(255,255,255,0.10)" : "rgba(15,23,42,0.10)";
    const cardHov = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";

    return (
        <div className="flex items-center gap-6 md:gap-10 w-full">
            {/* Left sticky title */}
            <div className="shrink-0 w-28 md:w-36">
                <h3
                    className="font-bold leading-tight"
                    style={{
                        fontFamily: "var(--font-orbitron)",
                        color: txt,
                        fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                    }}>
                    {title}
                </h3>
                <div className="w-8 h-1 rounded-full mt-2" style={{ background: accentColor }} />
            </div>

            {/* Scrollable cards */}
            <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto pb-2 flex-1"
                style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitOverflowScrolling: "touch",
                }}>
                {cards.map((card, i) => (
                    <motion.div
                        key={card.label}
                        className="shrink-0 flex flex-col items-center justify-center rounded-2xl p-4 cursor-default transition-all duration-300"
                        style={{
                            width: 120,
                            minHeight: 120,
                            background: cardBg,
                            border: `1px solid ${cardBdr}`,
                        }}
                        whileHover={{
                            y: -4,
                            scale: 1.04,
                            backgroundColor: cardHov,
                            borderColor: `${accentColor}40`,
                            boxShadow: `0 8px 30px ${accentColor}18`,
                        }}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.06 }}>
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                            style={{ background: `${accentColor}14`, color: accentColor }}>
                            <card.icon size={20} />
                        </div>
                        <p
                            className="text-center font-semibold leading-snug"
                            style={{ color: txt, fontSize: "0.72rem" }}>
                            {card.label}
                        </p>
                        <p
                            className="text-center mt-0.5 leading-snug"
                            style={{ color: txtFaint, fontSize: "0.63rem" }}>
                            {card.sublabel}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export function WhySolarChooseSection() {
    const { isDark } = useTheme();

    const bg = isDark ? "rgba(255,255,255,0.025)" : "rgba(15,23,42,0.025)";
    const bdr = isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.08)";

    return (
        <section
            className="relative z-10 py-16 px-6 overflow-hidden"
            aria-label="Why Solar and Why Choose Us">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Why Solar row */}
                <AnimatedSection>
                    <div
                        className="rounded-3xl px-6 py-8 md:px-10 md:py-10"
                        style={{ background: bg, border: `1px solid ${bdr}` }}>
                        <HorizontalScrollSection
                            title="Why Solar"
                            cards={whySolarCards}
                            accentColor="#f59e0b"
                        />
                    </div>
                </AnimatedSection>

                {/* Why Choose Us row */}
                <AnimatedSection delay={0.1}>
                    <div
                        className="rounded-3xl px-6 py-8 md:px-10 md:py-10"
                        style={{ background: bg, border: `1px solid ${bdr}` }}>
                        <HorizontalScrollSection
                            title="Why Choose Us"
                            cards={whyChooseCards}
                            accentColor="#06b6d4"
                        />
                    </div>
                </AnimatedSection>
            </div>

            {/* hide scrollbar globally for this section */}
            <style>{`
        .flex::-webkit-scrollbar { display: none; }
      `}</style>
        </section>
    );
}
