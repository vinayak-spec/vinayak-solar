import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiZap, FiDollarSign, FiSun, FiArrowRight } from "react-icons/fi";
import { BsLightningCharge, BsBatteryFull } from "react-icons/bs";
import { Link } from "react-router";
import { useTheme } from "../context/ThemeContext";

interface CalculatorResult {
    systemSize: number;
    monthlyGeneration: number;
    annualSavings: number;
    systemCost: number;
    subsidyAmount: number;
    netCost: number;
    paybackYears: number;
    co2Saved: number;
    backupHours?: number;
}

export function SolarCalculator() {
    const [monthlyBill, setMonthlyBill] = useState(3000);
    const [roofArea, setRoofArea] = useState(500);
    const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");
    const [systemType, setSystemType] = useState<"on-grid" | "off-grid">("on-grid");
    const [showResult, setShowResult] = useState(false);
    const { isDark } = useTheme();

    // ── Theme tokens ────────────────────────────────────────────────
    const txt = isDark ? "#ffffff" : "#0f172a";
    const txtMuted = isDark ? "rgba(255,255,255,0.6)" : "#475569";
    const txtFaint = isDark ? "rgba(255,255,255,0.4)" : "#64748b";
    const txtVFaint = isDark ? "rgba(255,255,255,0.25)" : "#94a3b8";
    const resultBg = isDark ? "rgba(245,158,11,0.06)" : "rgba(245,158,11,0.07)";
    const resultBdr = isDark ? "rgba(245,158,11,0.15)" : "rgba(245,158,11,0.22)";

    const tabActive = (key: string, cur: string) => key === cur;
    const tabBg = (key: string, cur: string) =>
        tabActive(key, cur)
            ? "linear-gradient(135deg, #f59e0b, #f97316)"
            : isDark
              ? "rgba(255,255,255,0.05)"
              : "rgba(15,23,42,0.05)";
    const tabColor = (key: string, cur: string) =>
        tabActive(key, cur) ? "#fff" : isDark ? "rgba(255,255,255,0.5)" : "#64748b";
    const tabBorder = (key: string, cur: string) =>
        tabActive(key, cur)
            ? "rgba(245,158,11,0.3)"
            : isDark
              ? "rgba(255,255,255,0.08)"
              : "rgba(15,23,42,0.1)";

    const accentColor = systemType === "on-grid" ? "#f59e0b" : "#06b6d4";

    // ── Calculation ─────────────────────────────────────────────────
    const result = useMemo<CalculatorResult>(() => {
        const avgTariff = propertyType === "commercial" ? 8 : 7;
        const peakSunHrs = 5;
        const unitsConsumed = monthlyBill / avgTariff;
        const rawSize = unitsConsumed / (peakSunHrs * 30);
        const cappedSystem = Math.min(Math.max(rawSize, 1), roofArea / 100);

        const monthlyGeneration = Math.round(cappedSystem * peakSunHrs * 30);
        const billReduction = Math.min(monthlyGeneration * avgTariff, monthlyBill);
        const annualSavings = billReduction * 12;

        // Base cost
        const baseCostPerKW = propertyType === "residential" ? 55000 : 50000;
        // Off-grid adds ~₹15,000/kWh for battery (typically 2x system size kWh)
        const batteryAdd = systemType === "off-grid" ? cappedSystem * 2 * 15000 : 0;
        const systemCost = Math.round(cappedSystem * baseCostPerKW + batteryAdd);

        // Subsidy: only for on-grid residential
        let subsidyRate = 0;
        if (systemType === "on-grid" && propertyType === "residential") {
            if (cappedSystem <= 2) subsidyRate = 0.3;
            else if (cappedSystem <= 3) subsidyRate = 0.18;
        }
        const subsidyAmount = Math.round(systemCost * subsidyRate);
        const netCost = systemCost - subsidyAmount;
        const paybackYears =
            annualSavings > 0 ? Math.round((netCost / annualSavings) * 10) / 10 : 0;
        const co2Saved = Math.round(cappedSystem * 1.5 * 10) / 10;
        const backupHours =
            systemType === "off-grid"
                ? Math.round(cappedSystem * 2 * 0.8) // rough: battery kWh / 1 kW avg load
                : undefined;

        return {
            systemSize: Math.round(cappedSystem * 10) / 10,
            monthlyGeneration,
            annualSavings,
            systemCost,
            subsidyAmount,
            netCost,
            paybackYears,
            co2Saved,
            backupHours,
        };
    }, [monthlyBill, roofArea, propertyType, systemType]);

    const fmt = (n: number) =>
        n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString("en-IN")}`;

    return (
        <div
            className="glass-medium rounded-3xl p-7 relative overflow-hidden"
            style={{
                border: `1px solid ${accentColor}35`,
                boxShadow: `0 20px 80px rgba(0,0,0,0.45), 0 0 60px ${accentColor}08`,
                transition: "border-color 0.5s, box-shadow 0.5s",
            }}>
            {/* BG glows */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 320,
                    height: 320,
                    pointerEvents: "none",
                    background: `radial-gradient(circle at 70% 20%, ${accentColor}12, transparent 65%)`,
                    transition: "background 0.5s",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: 240,
                    height: 240,
                    pointerEvents: "none",
                    background: `radial-gradient(circle at 30% 80%, ${accentColor}08, transparent 65%)`,
                    transition: "background 0.5s",
                }}
            />

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                        style={{
                            background: `linear-gradient(135deg, ${accentColor}, ${systemType === "on-grid" ? "#f97316" : "#3b82f6"})`,
                        }}>
                        <FiSun size={20} className="text-white" />
                    </div>
                    <div>
                        <h3
                            className="font-bold text-lg"
                            style={{ fontFamily: "var(--font-space)", color: txt }}>
                            Solar Savings Calculator
                        </h3>
                        <p style={{ color: txtFaint, fontSize: "0.75rem" }}>
                            Estimate savings for on-grid & off-grid
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="space-y-5 mb-6">
                    {/* System Type */}
                    <div>
                        <label
                            className="text-xs mb-2 block font-semibold"
                            style={{ color: txtMuted }}>
                            System Type
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {(["on-grid", "off-grid"] as const).map((t) => (
                                <button
                                    key={t}
                                    onClick={() => {
                                        setSystemType(t);
                                        setShowResult(false);
                                    }}
                                    className="py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                                    style={{
                                        background: tabBg(t, systemType),
                                        color: tabColor(t, systemType),
                                        border: `1px solid ${tabBorder(t, systemType)}`,
                                        boxShadow:
                                            t === systemType
                                                ? `0 4px 18px ${accentColor}30`
                                                : "none",
                                    }}>
                                    {t === "on-grid" ? (
                                        <>
                                            <BsLightningCharge size={13} /> On-Grid
                                        </>
                                    ) : (
                                        <>
                                            <BsBatteryFull size={13} /> Off-Grid
                                        </>
                                    )}
                                </button>
                            ))}
                        </div>
                        <p className="text-xs mt-2" style={{ color: txtVFaint }}>
                            {systemType === "on-grid"
                                ? "⚡ Grid-connected · PM Surya Ghar subsidy · Net metering"
                                : "🔋 Battery backup · Works 24/7 · No grid dependency"}
                        </p>
                    </div>

                    {/* Property Type */}
                    <div>
                        <label className="text-xs mb-2 block" style={{ color: txtMuted }}>
                            Property Type
                        </label>
                        <div className="flex gap-2">
                            {(["residential", "commercial"] as const).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => {
                                        setPropertyType(type);
                                        setShowResult(false);
                                    }}
                                    className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all capitalize"
                                    style={{
                                        background: tabBg(type, propertyType),
                                        color: tabColor(type, propertyType),
                                        border: `1px solid ${tabBorder(type, propertyType)}`,
                                    }}>
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Monthly Bill slider */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-xs" style={{ color: txtMuted }}>
                                Monthly Electricity Bill
                            </label>
                            <span className="font-semibold text-sm" style={{ color: "#f59e0b" }}>
                                ₹{monthlyBill.toLocaleString("en-IN")}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="500"
                            max="50000"
                            step="500"
                            value={monthlyBill}
                            onChange={(e) => {
                                setMonthlyBill(Number(e.target.value));
                                setShowResult(false);
                            }}
                            className="w-full"
                            style={{ accentColor: "#f59e0b" }}
                        />
                        <div
                            className="flex justify-between text-xs mt-1"
                            style={{ color: txtVFaint }}>
                            <span>₹500</span>
                            <span>₹50,000</span>
                        </div>
                    </div>

                    {/* Roof Area slider */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-xs" style={{ color: txtMuted }}>
                                Available Roof/Space Area
                            </label>
                            <span className="font-semibold text-sm" style={{ color: "#06b6d4" }}>
                                {roofArea} sq.ft
                            </span>
                        </div>
                        <input
                            type="range"
                            min="100"
                            max="5000"
                            step="50"
                            value={roofArea}
                            onChange={(e) => {
                                setRoofArea(Number(e.target.value));
                                setShowResult(false);
                            }}
                            className="w-full"
                            style={{ accentColor: "#06b6d4" }}
                        />
                        <div
                            className="flex justify-between text-xs mt-1"
                            style={{ color: txtVFaint }}>
                            <span>100 sq.ft</span>
                            <span>5000 sq.ft</span>
                        </div>
                    </div>
                </div>

                {/* Calculate button */}
                <button
                    onClick={() => setShowResult(true)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-white text-base mb-5 transition-all"
                    style={{
                        background: `linear-gradient(135deg, ${accentColor}, ${systemType === "on-grid" ? "#f97316" : "#3b82f6"})`,
                        boxShadow: `0 6px 24px ${accentColor}40`,
                    }}>
                    <BsLightningCharge size={17} />
                    Calculate {systemType === "on-grid" ? "On-Grid" : "Off-Grid"} Savings
                </button>

                {/* Result */}
                <AnimatePresence>
                    {showResult && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}>
                            <div
                                className="rounded-2xl p-5"
                                style={{ background: resultBg, border: `1px solid ${resultBdr}` }}>
                                <div
                                    className="text-xs font-semibold uppercase tracking-wider mb-4"
                                    style={{ color: accentColor }}>
                                    {systemType === "on-grid" ? "⚡ On-Grid" : "🔋 Off-Grid"} —
                                    Estimated Results
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {[
                                        {
                                            label: "System Size",
                                            value: `${result.systemSize} kW`,
                                            icon: FiSun,
                                            color: "#f59e0b",
                                        },
                                        {
                                            label: "Monthly Saving",
                                            value: fmt(result.annualSavings / 12),
                                            icon: FiDollarSign,
                                            color: "#10b981",
                                        },
                                        {
                                            label: "Total Cost",
                                            value: fmt(result.netCost),
                                            icon: FiZap,
                                            color: "#8b5cf6",
                                        },
                                        systemType === "off-grid"
                                            ? {
                                                  label: "Battery Backup",
                                                  value: `${result.backupHours} hrs`,
                                                  icon: BsBatteryFull,
                                                  color: "#06b6d4",
                                              }
                                            : {
                                                  label: "Annual Saving",
                                                  value: fmt(result.annualSavings),
                                                  icon: BsLightningCharge,
                                                  color: "#06b6d4",
                                              },
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            className="glass rounded-xl p-3"
                                            style={{ border: `1px solid ${item.color}18` }}>
                                            <div
                                                className="text-xs mb-1"
                                                style={{ color: txtFaint }}>
                                                {item.label}
                                            </div>
                                            <div
                                                className="font-bold font-tech text-base"
                                                style={{ color: item.color }}>
                                                {item.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between text-xs mb-4 px-1">
                                    <span style={{ color: txtFaint }}>
                                        Payback:{" "}
                                        <span style={{ color: txt, fontWeight: 600 }}>
                                            {result.paybackYears} yrs
                                        </span>
                                    </span>
                                    <span style={{ color: txtFaint }}>
                                        CO₂ offset:{" "}
                                        <span className="text-green-400 font-semibold">
                                            {result.co2Saved} t/yr
                                        </span>
                                    </span>
                                </div>

                                {/* Subsidy info for on-grid residential */}
                                {result.subsidyAmount > 0 && systemType === "on-grid" && (
                                    <div
                                        className="flex items-start gap-2 text-xs p-3 rounded-xl mb-3"
                                        style={{
                                            background: "rgba(16,185,129,0.1)",
                                            border: "1px solid rgba(16,185,129,0.2)",
                                        }}>
                                        <span className="text-green-400 mt-0.5 shrink-0">🏛️</span>
                                        <span style={{ color: txtMuted }}>
                                            <strong className="text-green-400">
                                                PM Surya Ghar subsidy {fmt(result.subsidyAmount)}
                                            </strong>{" "}
                                            already deducted from total cost. Apply via our team for
                                            hassle-free processing.
                                        </span>
                                    </div>
                                )}

                                {/* Off-grid note */}
                                {systemType === "off-grid" && (
                                    <div
                                        className="flex items-start gap-2 text-xs p-3 rounded-xl mb-3"
                                        style={{
                                            background: "rgba(6,182,212,0.1)",
                                            border: "1px solid rgba(6,182,212,0.2)",
                                        }}>
                                        <span className="shrink-0" style={{ color: "#06b6d4" }}>
                                            🔋
                                        </span>
                                        <span style={{ color: txtMuted }}>
                                            Includes battery storage. Off-grid systems work during
                                            power cuts.
                                            <strong style={{ color: "#06b6d4" }}>
                                                {" "}
                                                No PM Surya Ghar subsidy
                                            </strong>{" "}
                                            on off-grid systems.
                                        </span>
                                    </div>
                                )}

                                <Link
                                    to="/contact"
                                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold transition-all"
                                    style={{
                                        background: `linear-gradient(135deg, ${accentColor}, ${systemType === "on-grid" ? "#f97316" : "#3b82f6"})`,
                                    }}>
                                    Get Custom {systemType === "on-grid" ? "On-Grid" : "Off-Grid"}{" "}
                                    Quote <FiArrowRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

