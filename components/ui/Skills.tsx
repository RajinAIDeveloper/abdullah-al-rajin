"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Brain, Code2, Rocket, ShieldCheck, ExternalLink, Folders, Calculator } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'

const skillsData = [
    {
        title: "AI Expert",
        description: "Specializing in Large Language Models, Generative AI, and Machine Learning integration for modern enterprise solutions.",
        icon: Brain,
        color: "from-purple-500 to-indigo-600",
        shadow: "shadow-purple-500/20",
    },
    {
        title: "Software Engineering",
        description: "Meta Certified React Web (Next.js) & React Native Mobile Developer. Expert in enterprise-grade backend development and database engineering.",
        icon: Code2,
        color: "from-blue-500 to-cyan-600",
        shadow: "shadow-blue-500/20",
    },
    {
        title: "Digital Transformation",
        description: "Modernizing legacy infrastructure and workflows through cloud-native solutions and automated business intelligence.",
        icon: Rocket,
        color: "from-orange-500 to-red-600",
        shadow: "shadow-orange-500/20",
    },
    {
        title: "Auditing & Compliance",
        description: "Certified ISACA CISA IT Auditor ensuring ecosystem integrity through security audits, SOC2/GDPR compliance frameworks, and risk management.",
        icon: ShieldCheck,
        color: "from-emerald-500 to-teal-600",
        shadow: "shadow-emerald-500/20",
    },
    {
        title: "Book Keeper",
        description: "Seasoned Bookkeeper certified by Intuit Academy (QuickBooks) and Tally. Expert in financial reporting, tax compliance, and automated accounting.",
        icon: Calculator,
        color: "from-amber-500 to-orange-600",
        shadow: "shadow-amber-500/20",
    },
]

export default function Skills() {
    const { t } = useLanguage()

    return (
        <section className="py-24 bg-white dark:bg-black relative overflow-hidden" id="skills">
            {/* Background Accents */}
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
                            Synthesizing deep technical knowledge with strategic business insight to deliver world-class digital experiences.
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
                            {/* Icon Container */}
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white mb-6 shadow-lg ${skill.shadow} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                                <skill.icon className="w-7 h-7" />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-[var(--primary)] transition-colors">
                                {skill.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 flex-grow">
                                {skill.description}
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                                <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold text-[11px] uppercase tracking-wider rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group/btn shadow-sm">
                                    Certifications
                                    <ExternalLink className="w-3 h-3 text-[var(--primary)] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                </button>
                                <Link
                                    href="#projects"
                                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-[11px] uppercase tracking-wider rounded-xl shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 text-center"
                                >
                                    Projects
                                    <Folders className="w-3 h-3" />
                                </Link>
                            </div>

                            {/* Corner Accent */}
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
