import React from "react";
import { motion, useInView } from "motion/react";

interface AnimatedSectionProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "fade" | "scale";
    duration?: number;
    once?: boolean;
    style?: React.CSSProperties;
}

const directionVariants = {
    up: { y: 60, opacity: 0 },
    down: { y: -60, opacity: 0 },
    left: { x: -60, opacity: 0 },
    right: { x: 60, opacity: 0 },
    fade: { opacity: 0 },
    scale: { scale: 0.85, opacity: 0 },
};

export function AnimatedSection({
    children,
    className,
    delay = 0,
    direction = "up",
    duration = 0.7,
    once = true,
    style,
}: AnimatedSectionProps) {
    const ref = React.useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, amount: 0.15 });

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ position: "relative", ...style }}
            initial={directionVariants[direction]}
            animate={isInView ? { x: 0, y: 0, opacity: 1, scale: 1 } : directionVariants[direction]}
            transition={{
                duration,
                delay,
                ease: [0.23, 1, 0.32, 1],
            }}>
            {children}
        </motion.div>
    );
}

interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
    once?: boolean;
}

export function StaggerContainer({
    children,
    className,
    staggerDelay = 0.1,
    once = true,
}: StaggerContainerProps) {
    const ref = React.useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, amount: 0.15 });

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ position: "relative" }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}>
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className,
    style,
}: {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}) {
    return (
        <motion.div
            className={className}
            style={{ position: "relative", ...style }}
            variants={{
                hidden: { y: 40, opacity: 0 },
                visible: {
                    y: 0,
                    opacity: 1,
                    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
                },
            }}>
            {children}
        </motion.div>
    );
}
