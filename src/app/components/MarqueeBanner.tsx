import { MdSolarPower, MdSecurity, MdVerified } from "react-icons/md";
import { BsLightningCharge, BsShieldCheck } from "react-icons/bs";
import { FiAward, FiStar } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const badges = [
    { icon: MdSolarPower, label: "MNRE Certified Installer", color: "#f59e0b" },
    { icon: BsLightningCharge, label: "500+ Projects Completed", color: "#06b6d4" },
    { icon: MdVerified, label: "ISO 9001:2015 Certified", color: "#10b981" },
    { icon: FiAward, label: "UPNEDA Award Winner", color: "#8b5cf6" },
    { icon: BsShieldCheck, label: "PM Surya Ghar Empaneled", color: "#f97316" },
    { icon: MdSecurity, label: "24/7 Monitoring & Support", color: "#ef4444" },
    { icon: FiStar, label: "4.9★ Rating · 320+ Reviews", color: "#f59e0b" },
    { icon: BsLightningCharge, label: "2 MW+ Solar Installed", color: "#06b6d4" },
];

export function MarqueeBanner() {
    const { isDark } = useTheme();
    const items = [...badges, ...badges];

    return (
        <div
            className="relative overflow-hidden py-3.5 "
            style={{
                background: isDark
                    ? "linear-gradient(90deg, rgba(245,158,11,0.05) 0%, rgba(3,7,26,0.6) 20%, rgba(3,7,26,0.6) 80%, rgba(6,182,212,0.05) 100%)"
                    : "linear-gradient(90deg, rgba(245,158,11,0.06) 0%, rgba(238,242,255,0.9) 20%, rgba(238,242,255,0.9) 80%, rgba(6,182,212,0.06) 100%)",
                borderTop: isDark
                    ? "1px solid rgba(245,158,11,0.15)"
                    : "1px solid rgba(245,158,11,0.20)",
                borderBottom: isDark
                    ? "1px solid rgba(6,182,212,0.12)"
                    : "1px solid rgba(6,182,212,0.15)",
                backdropFilter: "blur(10px)",
            }}
            aria-hidden="true">
            {/* Left fade */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: 100,
                    zIndex: 2,
                    background: isDark
                        ? "linear-gradient(to right, rgba(3,7,26,0.95), transparent)"
                        : "linear-gradient(to right, rgba(238,242,255,0.95), transparent)",
                    pointerEvents: "none",
                }}
            />
            {/* Right fade */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: 100,
                    zIndex: 2,
                    background: isDark
                        ? "linear-gradient(to left, rgba(3,7,26,0.95), transparent)"
                        : "linear-gradient(to left, rgba(238,242,255,0.95), transparent)",
                    pointerEvents: "none",
                }}
            />

            <div className="marquee-track flex gap-8 w-max">
                {items.map((badge, i) => (
                    <div key={i} className="flex items-center gap-2.5 shrink-0 px-1">
                        <div
                            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                            style={{
                                background: `${badge.color}22`,
                                color: badge.color,
                                boxShadow: `0 0 8px ${badge.color}40`,
                            }}>
                            <badge.icon size={13} />
                        </div>
                        <span
                            className="text-sm whitespace-nowrap"
                            style={{
                                color: isDark ? "rgba(255,255,255,0.55)" : "#475569",
                                letterSpacing: "0.01em",
                            }}>
                            {badge.label}
                        </span>
                        <span style={{ color: badge.color, opacity: 0.35, marginLeft: 4 }}>◆</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

