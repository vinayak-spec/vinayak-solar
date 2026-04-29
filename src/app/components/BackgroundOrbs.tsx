import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useTheme } from "../context/ThemeContext";

const orbs = [
    { x: "8%", y: "12%", color: "rgba(245,158,11,0.22)", size: 750, dur: 22, delay: 0 },
    { x: "78%", y: "60%", color: "rgba(6,182,212,0.18)", size: 650, dur: 28, delay: 3 },
    { x: "50%", y: "-5%", color: "rgba(139,92,246,0.16)", size: 580, dur: 26, delay: 6 },
    { x: "92%", y: "25%", color: "rgba(16,185,129,0.13)", size: 420, dur: 34, delay: 2 },
    { x: "20%", y: "78%", color: "rgba(239,68,68,0.10)", size: 500, dur: 20, delay: 8 },
    { x: "60%", y: "45%", color: "rgba(245,158,11,0.09)", size: 350, dur: 30, delay: 5 },
];

const lightOrbs = [
    { x: "8%", y: "12%", color: "rgba(245,158,11,0.10)", size: 750, dur: 22, delay: 0 },
    { x: "78%", y: "60%", color: "rgba(6,182,212,0.08)", size: 650, dur: 28, delay: 3 },
    { x: "50%", y: "-5%", color: "rgba(139,92,246,0.07)", size: 580, dur: 26, delay: 6 },
    { x: "92%", y: "25%", color: "rgba(16,185,129,0.06)", size: 420, dur: 34, delay: 2 },
    { x: "20%", y: "78%", color: "rgba(239,68,68,0.05)", size: 500, dur: 20, delay: 8 },
    { x: "60%", y: "45%", color: "rgba(99,102,241,0.06)", size: 350, dur: 30, delay: 5 },
];

// Floating particles config
const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: `${(i * 37 + 5) % 100}%`,
    y: `${(i * 53 + 10) % 100}%`,
    size: i % 3 === 0 ? 3 : i % 3 === 1 ? 2 : 1.5,
    opacity: 0.15 + (i % 5) * 0.06,
    dur: 8 + (i % 7) * 2,
    delay: (i * 0.4) % 6,
    color: i % 4 === 0 ? "#f59e0b" : i % 4 === 1 ? "#06b6d4" : i % 4 === 2 ? "#8b5cf6" : "#10b981",
}));

/* Tiny animated canvas for a star-field / noise shimmer */
function StarField({ isDark }: { isDark: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId: number;
        let w = canvas.offsetWidth;
        let h = canvas.offsetHeight;
        canvas.width = w;
        canvas.height = h;

        const stars = Array.from({ length: isDark ? 120 : 40 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.2 + 0.3,
            a: Math.random(),
            speed: Math.random() * 0.005 + 0.002,
            phase: Math.random() * Math.PI * 2,
        }));

        const render = (t: number) => {
            ctx.clearRect(0, 0, w, h);
            stars.forEach((s) => {
                const alpha = s.a * (0.4 + 0.6 * Math.sin(t * s.speed + s.phase));
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = isDark
                    ? `rgba(255,255,255,${alpha * 0.7})`
                    : `rgba(100,120,200,${alpha * 0.3})`;
                ctx.fill();
            });
            animId = requestAnimationFrame(render);
        };
        animId = requestAnimationFrame(render);

        const handleResize = () => {
            w = canvas.offsetWidth;
            h = canvas.offsetHeight;
            canvas.width = w;
            canvas.height = h;
        };
        window.addEventListener("resize", handleResize);
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", handleResize);
        };
    }, [isDark]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
            }}
            aria-hidden="true"
        />
    );
}

export function BackgroundOrbs() {
    const { isDark } = useTheme();
    const activeOrbs = isDark ? orbs : lightOrbs;

    return (
        <div
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                overflow: "hidden",
                pointerEvents: "none",
                zIndex: 0,
            }}>
            {/* ── Subtle dot-grid ── */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: isDark
                        ? "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)"
                        : "radial-gradient(rgba(80,100,200,0.07) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage: "radial-gradient(ellipse at 50% 50%, black 20%, transparent 80%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse at 50% 50%, black 20%, transparent 80%)",
                }}
            />

            {/* ── Animated scan-lines ── */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: isDark
                        ? "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)"
                        : "repeating-linear-gradient(0deg, rgba(0,0,50,0.025) 0px, rgba(0,0,50,0.025) 1px, transparent 1px, transparent 4px)",
                    pointerEvents: "none",
                }}
            />

            {/* ── Star field canvas ── */}
            <StarField isDark={isDark} />

            {/* ── Floating orbs ── */}
            {activeOrbs.map((orb, i) => (
                <motion.div
                    key={i}
                    style={{
                        position: "absolute",
                        left: orb.x,
                        top: orb.y,
                        width: orb.size,
                        height: orb.size,
                        borderRadius: "50%",
                        background: `radial-gradient(circle at 35% 35%, ${orb.color}, transparent 68%)`,
                        filter: `blur(${50 + i * 5}px)`,
                        transform: "translate(-50%, -50%)",
                        willChange: "transform",
                    }}
                    animate={{
                        x: [0, 50, -30, 40, -20, 0],
                        y: [0, -40, 45, -25, 30, 0],
                        scale: [1, 1.06, 0.94, 1.04, 0.97, 1],
                    }}
                    transition={{
                        duration: orb.dur,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: orb.delay,
                    }}
                />
            ))}

            {/* ── Floating particles ── */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    style={{
                        position: "absolute",
                        left: p.x,
                        top: p.y,
                        width: p.size,
                        height: p.size,
                        borderRadius: "50%",
                        background: p.color,
                        opacity: p.opacity,
                        boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                    }}
                    animate={{
                        y: [0, -20, 0, 15, 0],
                        x: [0, 10, -8, 5, 0],
                        opacity: [
                            p.opacity,
                            p.opacity * 1.8,
                            p.opacity * 0.5,
                            p.opacity * 1.4,
                            p.opacity,
                        ],
                    }}
                    transition={{
                        duration: p.dur,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: p.delay,
                    }}
                />
            ))}

            {/* ── Diagonal light beam (top-left) ── */}
            <div
                style={{
                    position: "absolute",
                    top: "-10%",
                    left: "-10%",
                    width: "60%",
                    height: "60%",
                    background: isDark
                        ? "conic-gradient(from 200deg at 0% 0%, rgba(245,158,11,0.04) 0deg, transparent 60deg)"
                        : "conic-gradient(from 200deg at 0% 0%, rgba(245,158,11,0.02) 0deg, transparent 60deg)",
                    pointerEvents: "none",
                }}
            />

            {/* ── Diagonal light beam (bottom-right) ── */}
            <div
                style={{
                    position: "absolute",
                    bottom: "-10%",
                    right: "-10%",
                    width: "55%",
                    height: "55%",
                    background: isDark
                        ? "conic-gradient(from 20deg at 100% 100%, rgba(6,182,212,0.04) 0deg, transparent 60deg)"
                        : "conic-gradient(from 20deg at 100% 100%, rgba(6,182,212,0.02) 0deg, transparent 60deg)",
                    pointerEvents: "none",
                }}
            />

            {/* ── Base vignette ── */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: isDark
                        ? "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(3,7,26,0.55) 100%)"
                        : "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(238,242,255,0.5) 100%)",
                }}
            />
        </div>
    );
}

