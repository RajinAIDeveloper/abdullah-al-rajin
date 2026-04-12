"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Brain, Code2, Rocket, ShieldCheck, ExternalLink, Folders, Calculator, Database, Cpu, Workflow } from 'lucide-react'
import { HOME_SKILL_CARDS } from '@/lib/portfolio-assistant-data'

const iconMap = {
    Brain,
    Code2,
    Rocket,
    ShieldCheck,
    Calculator,
    Database,
    Cpu,
    Workflow,
}

export default function Skills() {
    return (
        <section className="py-24 bg-white dark:bg-black relative overflow-hidden" id="skills">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                            Expertise & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Core Skills</span>
                        </h2>
                        <div className="w-20 h-1.5 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] mx-auto rounded-full mb-6" />
                        <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400 font-medium">
                            A broader skills stack covering frontend, backend, databases, data workflows, AI systems, tooling, and product-minded implementation.
                        </p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                    {HOME_SKILL_CARDS.map((skill, index) => {
                        const Icon = iconMap[skill.icon as keyof typeof iconMap] || Code2

                        return (
                        <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group relative flex flex-col h-full bg-gray-50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-100 dark:border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:border-gray-200 dark:hover:border-gray-700"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white mb-6 shadow-lg ${skill.shadow} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                                <Icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[var(--primary)] transition-colors">
                                {skill.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 flex-grow">
                                {skill.description}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                                <Link
                                    href="/certifications"
                                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold text-[11px] uppercase tracking-wider rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group/btn shadow-sm"
                                >
                                    Certifications
                                    <ExternalLink className="w-3 h-3 text-[var(--primary)] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                </Link>
                                <Link
                                    href="/projects"
                                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-[11px] uppercase tracking-wider rounded-xl shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 text-center"
                                >
                                    Projects
                                    <Folders className="w-3 h-3" />
                                </Link>
                            </div>

                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity">
                                <Icon className="w-12 h-12" />
                            </div>
                        </motion.div>
                    )})}
                </div>
            </div>
        </section>
    )
}
