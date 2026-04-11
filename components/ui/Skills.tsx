"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Brain, Code2, Rocket, ShieldCheck, ExternalLink, Folders, Calculator, Database, Cpu, Workflow } from 'lucide-react'

const skillsData = [
    {
        title: "Frontend",
        description: "React, TypeScript, JavaScript (ES6+), HTML5, CSS3, responsive design, and cross-browser compatibility for production-ready interfaces.",
        icon: Code2,
        color: "from-blue-500 to-cyan-600",
        shadow: "shadow-blue-500/20",
    },
    {
        title: "UI/UX",
        description: "UX research, wireframing, prototyping, UI design, user-centered design, accessibility, design systems, Figma, and UX/UI implementation.",
        icon: Rocket,
        color: "from-orange-500 to-red-600",
        shadow: "shadow-orange-500/20",
    },
    {
        title: "Backend",
        description: "Python, Django, REST APIs, and authentication systems for connected frontend-backend workflows and business applications.",
        icon: ShieldCheck,
        color: "from-emerald-500 to-teal-600",
        shadow: "shadow-emerald-500/20",
    },
    {
        title: "Database",
        description: "MySQL, SQL, PostgreSQL, Prisma, data modeling, and query optimization for scalable and maintainable application data layers.",
        icon: Database,
        color: "from-amber-500 to-orange-600",
        shadow: "shadow-amber-500/20",
    },
    {
        title: "Data Engineering",
        description: "Data pipelines, ETL concepts, data modeling, structured data processing, embeddings, and vector-based retrieval workflows.",
        icon: Calculator,
        color: "from-amber-500 to-orange-600",
        shadow: "shadow-amber-500/20",
    },
    {
        title: "Machine Learning / AI",
        description: "Machine learning fundamentals, generative AI, RAG pipeline design, AI agent design, LangGraph, LangChain, prompt engineering, AI automation, receipt parsing, and intelligent document processing.",
        icon: Brain,
        color: "from-purple-500 to-indigo-600",
        shadow: "shadow-purple-500/20",
    },
    {
        title: "Tools",
        description: "Git, GitHub, Vercel, and API testing workflows that support reliable development, deployment, and collaboration.",
        icon: Cpu,
        color: "from-sky-500 to-blue-700",
        shadow: "shadow-sky-500/20",
    },
    {
        title: "Other",
        description: "AI integration, performance optimization, product thinking, and CMS support across practical product delivery work.",
        icon: Workflow,
        color: "from-fuchsia-500 to-violet-600",
        shadow: "shadow-fuchsia-500/20",
    },
]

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
                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group relative flex flex-col h-full bg-gray-50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-100 dark:border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:border-gray-200 dark:hover:border-gray-700"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white mb-6 shadow-lg ${skill.shadow} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                                <skill.icon className="w-7 h-7" />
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
                                <skill.icon className="w-12 h-12" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
