"use client"

import React from 'react'
import { motion } from 'framer-motion'
import {
    Cpu,
    ShieldCheck,
    Code2,
    BarChart,
    Workflow,
    ArrowUpRight
} from 'lucide-react'
import { useLanguage } from '../LanguageProvider'

export default function Services() {
    const { t } = useLanguage()

    const services = [
        {
            icon: Workflow,
            title: "AI & Intelligent Automation",
            description: "Implementing cutting-edge AI solutions and LLM integrations to automate complex business processes and drive intelligent decision-making.",
            gradient: "from-purple-600 to-pink-500"
        },
        {
            icon: Code2,
            title: "Enterprise SE (Meta Certified)",
            description: "High-performance full-stack development. Building scalable, secure, and user-centric applications using modern frameworks and best practices.",
            gradient: "from-indigo-600 to-blue-500"
        },
        {
            icon: ShieldCheck,
            title: "IT Audit & Compliance",
            description: "Comprehensive ISACA CISA standard audits. Ensuring your systems are secure, compliant with global standards, and architected for risk mitigation.",
            gradient: "from-emerald-600 to-teal-500"
        },
        {
            icon: BarChart,
            title: "Financial Tech Automation",
            description: "Bridging the gap between code and finance. Specialized in Intuit/Tally automation and custom accounting integrations for efficiency.",
            gradient: "from-orange-600 to-amber-500"
        }
    ]

    return (
        <section id="services" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
            {/* Background elements */}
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
                            Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Technical Services</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                            Premium consultancy and execution at the intersection of technology, security, and finance.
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
                            Available for Global Engagements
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
                            {/* Decorative gradient corner */}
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

                    {/* Custom contact card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl flex flex-col justify-between text-white shadow-xl shadow-blue-500/20"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-4">Have a complex project in mind?</h3>
                            <p className="opacity-90 mb-6">Let's discuss how my cross-disciplinary expertise can help your business scale.</p>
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
