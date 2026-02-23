"use client"

import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { useSiteData } from '@/components/SiteDataProvider'
import { useRef } from 'react'

// Deterministic pseudo-random to avoid hydration mismatch
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 9301 + 49297) * 49311;
    return x - Math.floor(x);
}

// Pre-compute bubble data
const bubbles = Array.from({ length: 15 }).map((_, i) => ({
    width: `${(4 + seededRandom(i * 4 + 900) * 6).toFixed(3)}px`,
    height: `${(4 + seededRandom(i * 4 + 901) * 8).toFixed(3)}px`,
    left: `${(seededRandom(i * 4 + 902) * 100).toFixed(4)}%`,
    background: i % 2 === 0 ? 'rgba(59,130,246,0.3)' : 'rgba(168,85,247,0.3)',
    xOffset: Math.sin(i) * 30,
    duration: 8 + seededRandom(i * 4 + 903) * 6,
    delay: seededRandom(i * 4 + 904) * 10,
}));

export default function Experience() {
    const { t } = useLanguage()
    const { snapshot } = useSiteData()
    const sectionRef = useRef<HTMLElement>(null)

    // Scroll-linked timeline progress
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    })
    const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"])

    const fallbackExperiences = [
        {
            role: "Fractional CTO",
            company: "Self-Employed / Consultancy",
            period: "2024 - Present",
            description: "Providing strategic technical leadership. Architecting scalable SaaS solutions and overseeing product roadmaps.",
        },
        {
            role: "Senior System Architect",
            company: "Tech Enterprise Solutions",
            period: "2021 - 2024",
            description: "Led migration of legacy ERP systems to microservices. Improved reliability by 99.9% using AWS serverless.",
        },
        {
            role: "Full Stack Engineer",
            company: "Growth Startup Inc.",
            period: "2018 - 2021",
            description: "Built core product with Next.js/Python. Implemented real-time features for enterprise clients.",
        },
    ]

    const experiences = (snapshot?.experiences?.length ? snapshot.experiences : [])
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((e) => ({
            role: e.role,
            company: e.company,
            period: `${e.start_date} - ${e.end_date}`,
            description: e.summary || e.description?.split("|")?.[0] || "",
        }))

    const displayed = experiences.length ? experiences : fallbackExperiences

    return (
        <section ref={sectionRef} id="experience" className="py-20 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
            {/* Rising Bubbles Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {bubbles.map((bubble, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: bubble.width,
                            height: bubble.height,
                            left: bubble.left,
                            bottom: `-5%`,
                            background: bubble.background,
                        }}
                        animate={{
                            y: [0, -900],
                            x: [0, bubble.xOffset, 0],
                            opacity: [0, 0.7, 0],
                        }}
                        transition={{
                            duration: bubble.duration,
                            repeat: Infinity,
                            ease: "linear",
                            delay: bubble.delay,
                        }}
                    />
                ))}
                {/* Side gradient accents */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-transparent via-blue-400/30 dark:via-blue-500/15 to-transparent" />
                <div className="absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b from-transparent via-purple-400/30 dark:via-purple-500/15 to-transparent" />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                        {t('experience.title') || "Professional Journey"}
                    </h2>
                    <p className="mt-2 text-base text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                        {t('experience.subtitle') || "Timeline of technical leadership."}
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Static timeline track */}
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gray-200 dark:bg-gray-700" />

                    {/* Animated progress line that fills as user scrolls */}
                    <motion.div
                        className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 bg-gradient-to-b from-[var(--primary)] to-[var(--secondary)] origin-top"
                        style={{ height: lineHeight, top: 0 }}
                    />

                    <div className="space-y-10">
                        {displayed.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    x: index % 2 === 0 ? 40 : -40,
                                    y: 20,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0,
                                    y: 0,
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.12,
                                    type: "spring" as const,
                                    stiffness: 150,
                                    damping: 20,
                                }}
                                className={`relative flex flex-col md:flex-row gap-6 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Timeline Dot — with pulse glow */}
                                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 translate-y-1.5 md:translate-y-0 z-10">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring" as const, stiffness: 300, damping: 15, delay: index * 0.1 + 0.2 }}
                                        className="relative"
                                    >
                                        <div className="w-4 h-4 rounded-full bg-[var(--primary)] border-4 border-white dark:border-gray-900" />
                                        <div className="absolute inset-0 rounded-full bg-[var(--primary)] animate-ping opacity-20" />
                                    </motion.div>
                                </div>

                                {/* Content Card */}
                                <div className="ml-10 md:ml-0 md:w-1/2">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
                                        className={`bg-white dark:bg-gray-800/80 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/10 transition-shadow duration-300 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 text-[var(--primary)] mb-1">
                                            <Briefcase className="w-3.5 h-3.5" />
                                            <span className="text-xs font-bold uppercase tracking-wider">{exp.company}</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{exp.role}</h3>
                                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-xs mb-3">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{exp.period}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Empty Space for the other side */}
                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
