import React, { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface CounterProps {
    end: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
}

function Counter({ end, suffix = "", prefix = "", duration = 2000 }: CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const started = useRef(false);

    useEffect(() => {
        if (isInView && !started.current) {
            started.current = true;
            const startTime = Date.now();
            const endTime = startTime + duration;

            const update = () => {
                const now = Date.now();
                const progress = Math.min((now - startTime) / duration, 1);
                // Ease out
                const eased = 1 - Math.pow(1 - progress, 3);
                setCount(Math.round(eased * end));

                if (now < endTime) {
                    requestAnimationFrame(update);
                } else {
                    setCount(end);
                }
            };

            requestAnimationFrame(update);
        }
    }, [isInView, end, duration]);

    return (
        <span ref={ref} style={{ position: "relative", display: "inline-block" }}>
            {prefix}
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

interface StatItem {
    value: number;
    suffix?: string;
    prefix?: string;
    label: string;
    sublabel?: string;
    icon: React.ReactNode;
    color: string;
}

interface StatsCounterProps {
    stats: StatItem[];
}

export function StatsCounter({ stats }: StatsCounterProps) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
                <div
                    key={idx}
                    className="glass-medium stat-card rounded-2xl p-6 text-center group cursor-default relative overflow-hidden"
                    style={{
                        border: `1px solid ${stat.color}18`,
                        borderRadius: "20px",
                        transition:
                            "transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease, border-color 0.4s ease",
                    }}
                    onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.transform = "translateY(-10px) scale(1.02)";
                        el.style.boxShadow = `0 24px 70px rgba(0,0,0,0.5), 0 0 50px ${stat.color}30`;
                        el.style.borderColor = `${stat.color}45`;
                    }}
                    onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.transform = "translateY(0) scale(1)";
                        el.style.boxShadow = "none";
                        el.style.borderColor = `${stat.color}18`;
                    }}>
                    {/* Top accent line */}
                    <div
                        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                        style={{
                            background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
                        }}
                    />

                    {/* Icon */}
                    <div
                        className="mx-auto mb-3 flex items-center justify-center w-12 h-12 rounded-xl"
                        style={{
                            background: `${stat.color}18`,
                            color: stat.color,
                            fontSize: "1.5rem",
                            boxShadow: `0 0 20px ${stat.color}25`,
                            border: `1px solid ${stat.color}25`,
                        }}>
                        {stat.icon}
                    </div>

                    {/* Number */}
                    <div
                        className="text-3xl md:text-4xl font-bold font-tech mb-1"
                        style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}50` }}>
                        <Counter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                    </div>

                    {/* Label */}
                    <div className="text-sm text-white/75 font-medium">{stat.label}</div>
                    {stat.sublabel && (
                        <div className="text-xs text-white/40 mt-1">{stat.sublabel}</div>
                    )}
                </div>
            ))}
        </div>
    );
}
