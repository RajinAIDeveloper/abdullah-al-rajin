"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Products() {
    const products = [
        {
            title: "QB AI",
            category: "AI Financial Platform",
            description: "Production-grade full-stack AI financial platform built with TypeScript, Next.js, React, Prisma, and PostgreSQL, combining RAG, AI agents, receipt parsing, collaboration, budgets, assets, liabilities, and financial statements.",
            outcome: "Delivered a modern finance + AI product with real-time workflows, role-based collaboration, and production-ready product engineering.",
            image: "/qb-image.jpg",
            link: "https://qb-ai.vercel.app/",
            tags: ["Next.js", "Prisma", "PostgreSQL", "LangGraph", "Clerk", "Gemini AI"],
        },
        {
            title: "Cash Incentive Solutions",
            category: "FinTech Automation Platform",
            description: "AI automation-based fintech platform built for Hoda Vasi Chowdhury & Co to streamline cash incentive workflows with validation, real-time calculations, reporting, and certificate generation.",
            outcome: "Built and maintained a long-running production system with real business impact, reliability, and continuous improvement.",
            image: "/images/products/cash-incentive.png",
            link: "https://cashincentivesolutions.com/",
            tags: ["Django", "FinTech", "AI Automation", "Business Workflow"],
        }
    ]

    return (
        <section id="products" className="py-24 bg-gray-50 dark:bg-gray-900/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 dark:opacity-30">
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-400 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-400 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                            Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Products</span>
                        </h2>
                        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-6" />
                        <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400 font-medium">
                            Production software built around real business workflows, automation, and long-term ownership.
                        </p>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.08 }}
                            className="overflow-hidden rounded-[1.6rem] bg-[#1f2b3f] text-white shadow-2xl"
                        >
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>

                            <div className="p-7">
                                <div className="mb-4 flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">
                                            {product.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-300">
                                            {product.category}
                                        </p>
                                    </div>
                                    <span className="rounded-lg bg-[#b8d8ff] px-3 py-1 text-xs font-bold text-blue-700">
                                        Featured
                                    </span>
                                </div>

                                <p className="mb-6 text-lg leading-relaxed text-slate-100">
                                    {product.description}
                                </p>

                                <div className="mb-5 rounded-2xl bg-[#36435a] p-4">
                                    <p className="text-sm font-bold text-white">Outcome:</p>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-200">
                                        {product.outcome}
                                    </p>
                                </div>

                                <div className="mb-5">
                                    <Link
                                        href={product.link}
                                        target="_blank"
                                        className="inline-flex items-center justify-center rounded-xl bg-[#1d6bff] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1557d4]"
                                    >
                                        Live Demo
                                    </Link>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {product.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-[#334155] px-3 py-1 text-xs text-slate-100"
                                        >
                                            {tag}
                                        </span>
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
