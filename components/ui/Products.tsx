"use client"

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, ArrowRight, Sparkles } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import Link from 'next/link'

export default function Products() {
    const { t } = useLanguage()

    const products = [
        {
            title: "Cash Incentive Solution",
            description: "A specialized FinTech platform designed for Chartered Accountants. It automates the entire cash incentive application process—from intelligent expense recognition to the automated creation of precise certificate documents.",
            image: "/images/products/cash-incentive.png",
            link: "https://cashincentivesolutions.com/",
            tags: ["AI Automation", "FinTech", "CA Tools"]
        }
    ]

    return (
        <section id="products" className="py-24 bg-gray-50 dark:bg-gray-900/30 relative overflow-hidden">
            {/* Background Accents */}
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
                            Scalable software solutions built to solve complex industrial challenges.
                        </p>
                    </motion.div>
                </div>

                <div className="flex justify-center">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="group max-w-4xl w-full bg-white dark:bg-gray-800/50 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-2xl flex flex-col md:flex-row"
                        >
                            {/* Product Image */}
                            <div className="md:w-1/2 relative h-64 md:h-auto overflow-hidden">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-blue-600/90 text-white text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-sm shadow-lg">
                                        Featured Product
                                    </span>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles className="w-5 h-5 text-blue-500" />
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {product.title}
                                    </h3>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                                    {product.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {product.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-400 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <Link
                                    href={product.link}
                                    target="_blank"
                                    className="inline-flex items-center justify-center gap-2 py-4 px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 group/link"
                                >
                                    Explore Solution
                                    <ExternalLink className="w-5 h-5 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
