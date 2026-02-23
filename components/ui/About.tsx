"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle2, Trophy, Code2, Cpu } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { useSiteData } from '@/components/SiteDataProvider'

// Deterministic pseudo-random to avoid hydration mismatch
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 9301 + 49297) * 49311;
    return x - Math.floor(x);
}

// Pre-compute particle positions
const particles = Array.from({ length: 12 }).map((_, i) => ({
    left: `${(seededRandom(i * 3 + 700) * 100).toFixed(4)}%`,
    bottom: `${(seededRandom(i * 3 + 701) * 40).toFixed(4)}%`,
    yOffset: -(30 + seededRandom(i * 3 + 702) * 50),
    duration: 4 + seededRandom(i * 3 + 703) * 4,
    delay: seededRandom(i * 3 + 704) * 5,
}));

/* Animated counter that counts up from 0 */
function AnimatedValue({ value, inView }: { value: string; inView: boolean }) {
    const numberMatch = value.match(/^(\d+)(.*)$/)
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!inView || !numberMatch) return
        const target = parseInt(numberMatch[1])
        const duration = 1500
        const steps = 40
        const increment = target / steps
        let current = 0
        const timer = setInterval(() => {
            current += increment
            if (current >= target) {
                setCount(target)
                clearInterval(timer)
            } else {
                setCount(Math.floor(current))
            }
        }, duration / steps)
        return () => clearInterval(timer)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView])

    if (!numberMatch) return <>{value}</>
    return <>{count}{numberMatch[2]}</>
}

export default function About() {
    const { t } = useLanguage()
    const { snapshot } = useSiteData()
    const about = snapshot?.content?.about || {}
    const statsRef = useRef<HTMLDivElement>(null)
    const statsInView = useInView(statsRef, { once: true, margin: "-50px" })

    type IconCmp = React.ComponentType<{ className?: string }>
    const iconMap: Record<string, IconCmp> = { Trophy, Code2, Cpu }
    const rawStats: { icon: string; label: string; value: string }[] = (about.stats || [
        { icon: "Trophy", label: "Experience", value: "5+ Years" },
        { icon: "Code2", label: "Projects", value: "30+" },
        { icon: "Cpu", label: "Tech Stack", value: "Modern" },
    ]) as { icon: string; label: string; value: string }[]
    const stats = rawStats.map((s) => ({
        icon: iconMap[s.icon] || Trophy,
        label: s.label,
        value: s.value,
    }))

    return (
        <section id="about" className="py-20 bg-white dark:bg-gray-950 relative overflow-hidden">
            {/* Gradient Wave Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-40 opacity-[0.07] dark:opacity-[0.04]"
                    style={{
                        background: 'linear-gradient(180deg, transparent 0%, var(--primary) 100%)',
                        borderRadius: '100% 100% 0 0',
                    }}
                    animate={{ y: [0, -15, 0], scaleX: [1, 1.05, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-32 opacity-[0.05] dark:opacity-[0.03]"
                    style={{
                        background: 'linear-gradient(180deg, transparent 0%, var(--secondary) 100%)',
                        borderRadius: '100% 100% 0 0',
                    }}
                    animate={{ y: [0, -10, 0], scaleX: [1.02, 0.98, 1.02] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                {/* Floating particles */}
                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-blue-400/20 dark:bg-blue-400/10"
                        style={{ left: p.left, bottom: p.bottom }}
                        animate={{ y: [0, p.yOffset, 0], opacity: [0, 0.6, 0] }}
                        transition={{ duration: p.duration, repeat: Infinity, ease: "easeOut", delay: p.delay }}
                    />
                ))}
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-bl from-indigo-100/50 dark:from-indigo-900/10 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-gradient-to-tr from-blue-100/50 dark:from-blue-900/10 to-transparent rounded-tr-full" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image/Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative hidden md:block"
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 max-w-sm mx-auto aspect-[4/5]"
                        >
                            <Image
                                src={about.image_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=750&fit=crop"}
                                alt="Developer workspace"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 384px"
                            />
                            {/* Subtle overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                        </motion.div>

                        {/* Animated decorative border */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="absolute top-6 left-6 w-full h-full border-2 border-blue-500/20 rounded-2xl -z-10 max-w-sm"
                        />
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-[var(--primary)] font-bold tracking-wider uppercase text-xs">
                            {about.subtitle || t('about.subtitle') || "About Me"}
                        </span>
                        <h2 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            {about.title || t('about.title') || "Building Digital Excellence"}
                        </h2>

                        {(about.paragraphs || [
                            "I am a fractional CTO and System Architect focused on building scalable engines for growth. From database engineering to cloud architecture on AWS.",
                            "I don't just write code; I design systems. Whether it's an ERP or an AI-powered SaaS, I ensure technology serves the business.",
                        ]).map((p: string, idx: number) => (
                            <p
                                key={idx}
                                className={idx === 0 ? "text-base text-gray-600 dark:text-gray-300 mb-4 leading-relaxed" : "text-base text-gray-600 dark:text-gray-300 mb-6 leading-relaxed"}
                            >
                                {p}
                            </p>
                        ))}

                        {/* Stats Grid — animated counters */}
                        <div ref={statsRef} className="grid grid-cols-3 gap-3 mb-6">
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, type: "spring" as const, stiffness: 200, damping: 20 }}
                                    whileHover={{ scale: 1.05, y: -3 }}
                                    className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center hover:shadow-md hover:shadow-blue-500/5 transition-all duration-300"
                                >
                                    <stat.icon className="w-5 h-5 mx-auto mb-1 text-blue-600 dark:text-blue-400" />
                                    <div className="font-bold text-gray-900 dark:text-white text-sm">
                                        <AnimatedValue value={stat.value} inView={statsInView} />
                                    </div>
                                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Highlights — staggered entrance */}
                        <ul className="space-y-2">
                            {(about.highlights || [
                                "Certified by Meta, Google, IBM, & AWS",
                                "Expert in Next.js, FastAPI, & Cloud Architecture",
                                "Focused on Scalability, Security, & Performance",
                            ]).map((item: string, i: number) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.1, type: "spring" as const, stiffness: 200, damping: 20 }}
                                    className="flex items-center gap-2.5"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + i * 0.1, type: "spring" as const, stiffness: 400, damping: 15 }}
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                    </motion.div>
                                    <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
