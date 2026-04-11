"use client"

import React from 'react'
import { motion } from 'framer-motion'
import {
    Cpu,
    Code2,
    BarChart,
    Workflow,
    ArrowUpRight
} from 'lucide-react'

export default function Services() {
    const services = [
        {
            icon: Code2,
            title: "React & Frontend Development",
            description: "Responsive, component-driven interfaces built with React, TypeScript, JavaScript, HTML5, and CSS3 for polished user experiences.",
            gradient: "from-indigo-600 to-blue-500"
        },
        {
            icon: Cpu,
            title: "Full-Stack Web Applications",
            description: "End-to-end product development using Python, Django, REST APIs, authentication systems, and modern frontend architecture.",
            gradient: "from-purple-600 to-pink-500"
        },
        {
            icon: BarChart,
            title: "UI/UX Implementation",
            description: "User-centered UI delivery informed by UX research, wireframes, prototypes, responsive behavior, and accessibility-minded design.",
            gradient: "from-orange-600 to-amber-500"
        },
        {
            icon: Workflow,
            title: "AI Features & Automation",
            description: "AI integrations, prompt-driven workflows, automation tooling, and intelligent product features that support real business use cases.",
            gradient: "from-emerald-600 to-teal-500"
        }
    ]

    return (
        <section id="services" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] border border-blue-500 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] border border-purple-500 rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-xl text-center md:text-left"
                    >
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                            Focused <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Product Services</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                            Practical frontend, full-stack, UI/UX, and AI execution shaped by shipped products and client-facing systems.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden md:block"
                    >
                        <div className="px-6 py-3 rounded-full border border-gray-200 dark:border-gray-800 text-sm font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Open to full-time, freelance, and product collaborations
                        </div>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group relative bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 transition-all hover:shadow-2xl hover:shadow-blue-500/10"
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-full`} />

                            <div className="relative z-10">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}>
                                    <service.icon className="w-7 h-7" />
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <div className="flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                                    Learn More <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl flex flex-col justify-between text-white shadow-xl shadow-blue-500/20"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Need a frontend, full-stack, or AI product partner?</h3>
                            <p className="opacity-90 mb-6">Let&apos;s discuss how your product can move from idea to reliable implementation.</p>
                        </div>
                        <a href="#contact" className="w-full py-4 bg-white text-blue-600 rounded-2xl font-bold text-center hover:bg-gray-50 transition-colors">
                            Start a Conversation
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
