"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Deterministic pseudo-random based on seed to avoid hydration mismatch
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 9301 + 49297) * 49311;
    return x - Math.floor(x);
}

// Pre-compute star positions deterministically
const stars = Array.from({ length: 80 }).map((_, i) => ({
    left: `${(seededRandom(i * 4) * 100).toFixed(4)}%`,
    top: `${(seededRandom(i * 4 + 1) * 100).toFixed(4)}%`,
    width: `${(seededRandom(i * 4 + 2) * 2 + 1).toFixed(4)}px`,
    height: `${(seededRandom(i * 4 + 3) * 2 + 1).toFixed(4)}px`,
    animationDelay: `${(seededRandom(i * 5 + 100) * 5).toFixed(4)}s`,
    animationDuration: `${(seededRandom(i * 5 + 200) * 3 + 2).toFixed(4)}s`,
}));

export const BackgroundBeams = () => {
    const { scrollYProgress } = useScroll()

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -150])
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -100])
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -60])

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Mesh Gradient Foundation */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--mesh-1),transparent_50%),radial-gradient(circle_at_80%_20%,var(--mesh-2),transparent_50%),radial-gradient(circle_at_20%_80%,var(--mesh-3),transparent_50%)] opacity-30 dark:opacity-20 translate-z-0" />

            {/* Textured Grain Overlay */}
            <div className="absolute inset-0 bg-grain mix-blend-overlay" />

            {/* Animated gradient orbs — parallax layers */}
            <motion.div
                style={{ y: y1 }}
                className="absolute w-[600px] h-[600px] rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[120px] -top-64 -left-64 animate-float-slow"
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute w-[500px] h-[500px] rounded-full bg-purple-500/10 dark:bg-purple-600/5 blur-[120px] top-1/4 -right-48 animate-float-medium"
            />
            <motion.div
                style={{ y: y3 }}
                className="absolute w-[400px] h-[400px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/5 blur-[100px] bottom-1/4 left-1/3 animate-float-fast"
            />

            {/* Elevated Sweep Lines */}
            <motion.div
                animate={{
                    x: ["-100%", "200%"],
                    opacity: [0, 0.4, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1,
                }}
                className="absolute top-1/3 w-[70%] h-px bg-gradient-to-r from-transparent via-blue-400/40 dark:via-blue-400/20 to-transparent rotate-[12deg]"
            />
            <motion.div
                animate={{
                    x: ["200%", "-100%"],
                    opacity: [0, 0.3, 0],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 5,
                }}
                className="absolute top-3/4 w-[60%] h-px bg-gradient-to-r from-transparent via-purple-400/40 dark:via-purple-400/20 to-transparent -rotate-[8deg]"
            />

            {/* Particle / Star field */}
            <div className="stars-container absolute inset-0">
                {stars.map((star, i) => (
                    <div
                        key={i}
                        className="star"
                        style={star}
                    />
                ))}
            </div>

            {/* Shooting stars */}
            <div className="shooting-star absolute" style={{ top: '10%', left: '80%', animationDelay: '1s' }} />
            <div className="shooting-star absolute" style={{ top: '40%', left: '10%', animationDelay: '4s', animationDuration: '9s' }} />
            <div className="shooting-star absolute" style={{ top: '70%', left: '90%', animationDelay: '7s' }} />
            <div className="shooting-star absolute" style={{ top: '25%', left: '30%', animationDelay: '10s', animationDuration: '11s' }} />
        </div>
    );
};
