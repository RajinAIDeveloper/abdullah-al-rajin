"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import Link from 'next/link'
import { useSiteData } from '@/components/SiteDataProvider'

// Deterministic pseudo-random to avoid hydration mismatch
function seededRandom(seed: number): number {
    const x = Math.sin(seed * 9301 + 49297) * 49311;
    return x - Math.floor(x);
}

// Pre-compute dot positions
const dots = Array.from({ length: 8 }).map((_, i) => ({
    left: `${(seededRandom(i * 3 + 500) * 80 + 10).toFixed(4)}%`,
    top: `${(seededRandom(i * 3 + 501) * 80 + 10).toFixed(4)}%`,
    duration: 3 + seededRandom(i * 3 + 502) * 3,
    delay: seededRandom(i * 3 + 503) * 5,
}));

export default function Projects() {
    const { t } = useLanguage()
    const { snapshot } = useSiteData()

    const defaultProjects = [
        {
            title: "FinTech Dashboard",
            description: "Real-time banking analytics serving 50k+ users. Built with Next.js and Go.",
            tags: ["Next.js", "Go", "AWS"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            links: { demo: "#", github: "#" },
        },
    ]

    const projects =
        snapshot?.featured_projects?.length
            ? snapshot.featured_projects.map((p) => {
                let tags: string[] = []
                try {
                    tags = JSON.parse(p.tech_stack || "[]")
                } catch {
                    tags = []
                }
                return {
                    title: p.title,
                    description: p.description,
                    tags,
                    image: p.image_url || defaultProjects[0].image,
                    links: { demo: p.demo_url || "#", github: p.github_url || "#" },
                }
            })
            : defaultProjects

    return (
        <section id="projects" className="py-20 bg-white dark:bg-gray-950 relative overflow-hidden">
            {/* Circuit Board / Grid Lines Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Horizontal animated lines */}
                {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                        key={`h-${i}`}
                        className="absolute h-px bg-gradient-to-r from-transparent via-blue-300/20 dark:via-blue-500/10 to-transparent"
                        style={{
                            top: `${15 + i * 18}%`,
                            left: 0,
                            right: 0,
                        }}
                        animate={{
                            opacity: [0, 0.6, 0],
                            scaleX: [0.3, 1, 0.3],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 1.2,
                        }}
                    />
                ))}
                {/* Vertical animated lines */}
                {Array.from({ length: 4 }).map((_, i) => (
                    <motion.div
                        key={`v-${i}`}
                        className="absolute w-px bg-gradient-to-b from-transparent via-purple-300/20 dark:via-purple-500/10 to-transparent"
                        style={{
                            left: `${20 + i * 20}%`,
                            top: 0,
                            bottom: 0,
                        }}
                        animate={{
                            opacity: [0, 0.5, 0],
                            scaleY: [0.3, 1, 0.3],
                        }}
                        transition={{
                            duration: 6 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.8,
                        }}
                    />
                ))}
                {/* Glowing dots at intersections */}
                {dots.map((dot, i) => (
                    <motion.div
                        key={`dot-${i}`}
                        className="absolute w-1.5 h-1.5 rounded-full bg-blue-400/30 dark:bg-blue-400/20"
                        style={{
                            left: dot.left,
                            top: dot.top,
                        }}
                        animate={{
                            scale: [0, 1.5, 0],
                            opacity: [0, 0.8, 0],
                        }}
                        transition={{
                            duration: dot.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: dot.delay,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                            {t('projects.title') || "Featured Projects"}
                        </h2>
                        <p className="mt-2 text-base text-gray-600 dark:text-gray-300 max-w-lg">
                            {t('projects.subtitle') || "Complex systems and user-centric applications."}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[var(--primary)] font-semibold hover:gap-3 transition-all">
                            View All Work <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                type: "spring" as const,
                                stiffness: 200,
                                damping: 20,
                            }}
                            whileHover={{ y: -6 }}
                            className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-blue-500/10 transition-all duration-300"
                        >
                            {/* Image with hover overlay */}
                            <div className="h-44 w-full relative overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                                {/* Hover overlay with links */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
                                    <motion.a
                                        href={project.links.github}
                                        initial={{ scale: 0 }}
                                        whileHover={{ scale: 1.1 }}
                                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                    >
                                        <Github className="w-5 h-5" />
                                    </motion.a>
                                    <motion.a
                                        href={project.links.demo}
                                        initial={{ scale: 0 }}
                                        whileHover={{ scale: 1.1 }}
                                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </motion.a>
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[var(--primary)] transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {project.tags.map((tag, tagIndex) => (
                                        <motion.span
                                            key={tag}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                                            className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-[var(--primary-soft)] text-[var(--primary)] uppercase tracking-wide"
                                        >
                                            {tag}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
