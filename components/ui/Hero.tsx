"use client"

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, Download, ChevronDown, FileText, FolderOpen } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { PERSONAL_INFO } from '@/lib/portfolio-content'

const TypingText = ({ text }: { text: string }) => {
    const letters = Array.from(text)

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    }

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as const, damping: 12, stiffness: 100 },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: { type: "spring" as const, damping: 12, stiffness: 100 },
        },
    }

    return (
        <motion.div
            style={{ display: "inline-block", paddingTop: "0.1em", paddingBottom: "0.1em" }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            {letters.map((letter, index) => (
                <motion.span variants={child} key={index}>
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.div>
    )
}

const resumeFormats = [
    {
        id: "pdf",
        name: "PDF Resume",
        description: "Best for hiring teams and applications",
        icon: FileText,
        color: "from-red-500 to-rose-600",
        href: PERSONAL_INFO.resumePdf,
    },
    {
        id: "docx",
        name: "DOCX Resume",
        description: "Editable Microsoft Word version",
        icon: Download,
        color: "from-blue-500 to-cyan-500",
        href: PERSONAL_INFO.resumeDocx,
    },
]

function FormatDropdown({
    show,
    anchorRef,
    onClose,
    onDownload,
}: {
    show: boolean
    anchorRef: React.RefObject<HTMLButtonElement | null>
    onClose: () => void
    onDownload: (id: string) => void
}) {
    const panelRef = useRef<HTMLDivElement>(null)
    const [pos, setPos] = useState({ top: 0, left: 0, width: 0 })

    const reposition = useCallback(() => {
        if (!anchorRef.current) return
        const r = anchorRef.current.getBoundingClientRect()
        setPos({
            top: r.bottom + window.scrollY + 12,
            left: r.left + window.scrollX,
            width: Math.max(r.width, 288),
        })
    }, [anchorRef])

    useEffect(() => {
        if (!show) return
        reposition()
        window.addEventListener("scroll", reposition, true)
        window.addEventListener("resize", reposition)
        return () => {
            window.removeEventListener("scroll", reposition, true)
            window.removeEventListener("resize", reposition)
        }
    }, [show, reposition])

    useEffect(() => {
        if (!show) return
        const handle = (e: MouseEvent) => {
            if (
                panelRef.current && !panelRef.current.contains(e.target as Node) &&
                anchorRef.current && !anchorRef.current.contains(e.target as Node)
            ) {
                onClose()
            }
        }
        document.addEventListener("mousedown", handle)
        return () => document.removeEventListener("mousedown", handle)
    }, [show, onClose, anchorRef])

    if (typeof window === "undefined") return null

    return createPortal(
        <AnimatePresence>
            {show && (
                <motion.div
                    ref={panelRef}
                    initial={{ opacity: 0, y: -8, scale: 0.96, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, scale: 0.96, filter: "blur(6px)" }}
                    transition={{ type: "spring" as const, duration: 0.4, bounce: 0.15 }}
                    className="bg-white/85 dark:bg-gray-900/85 backdrop-blur-2xl rounded-2xl border border-white/30 dark:border-gray-700/50 shadow-2xl shadow-black/15 dark:shadow-black/50 overflow-hidden ring-1 ring-black/5"
                    style={{
                        position: "absolute",
                        top: pos.top,
                        left: pos.left,
                        width: pos.width,
                        zIndex: 9999,
                    }}
                >
                    <div className="p-3 border-b border-gray-100/60 dark:border-gray-700/50 bg-gray-50/60 dark:bg-gray-800/60">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 px-2 flex items-center gap-1.5">
                            <FileText className="w-3 h-3 text-blue-500" /> Select Resume File
                        </p>
                    </div>

                    <div className="p-2 space-y-0.5">
                        {resumeFormats.map((format, i) => (
                            <motion.button
                                key={format.id}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.06 + 0.08, type: "spring" as const, stiffness: 300, damping: 24 }}
                                onClick={() => onDownload(format.id)}
                                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 group text-left border border-transparent hover:border-gray-100 dark:hover:border-gray-700 hover:shadow-sm"
                            >
                                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${format.color} text-white shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                                    <format.icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                                        {format.name}
                                    </p>
                                    <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 truncate opacity-70 group-hover:opacity-100 transition-opacity">
                                        {format.description}
                                    </p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0">
                                    <Download className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    )
}

export default function Hero() {
    const { t } = useLanguage()
    const [showFormats, setShowFormats] = useState(false)
    const btnRef = useRef<HTMLButtonElement>(null)

    const handleDownload = useCallback((formatId: string) => {
        const selectedFormat = resumeFormats.find((format) => format.id === formatId)
        if (selectedFormat) {
            window.open(selectedFormat.href, '_blank')
        }
        setShowFormats(false)
    }, [])

    return (
        <section className="relative min-h-[75vh] flex items-center justify-center pt-4 pb-12 overflow-hidden" id="home">
            <div className="absolute inset-0 z-0 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left relative"
                    >
                        <div className="absolute -inset-10 bg-gradient-to-r from-blue-500/5 to-purple-500/5 blur-[80px] -z-10 hidden lg:block" />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 mb-8 shadow-sm"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]"></span>
                            </span>
                            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-widest">
                                {t('hero.badge') || "Open to React, Frontend & AI Roles"}
                            </span>
                        </motion.div>

                        <h1 className="text-2xl md:text-2xl lg:text-2xl font-black tracking-tight text-gray-900 dark:text-white mb-6 leading-[1.15]">
                            {t('hero.title') || "Full-Stack, UI/UX & AI Engineer"} <br />
                            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--primary)] bg-[length:200%_auto] animate-gradient-fast pb-2">
                                <TypingText text={PERSONAL_INFO.name} />
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: 1.5, duration: 1 }}
                                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full blur-[0.5px]"
                                />
                            </span>
                        </h1>

                        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            {t('hero.subtitle') || PERSONAL_INFO.summary}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full sm:w-auto"
                            >
                                <Link
                                    href="/projects"
                                    className="relative group flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-bold shadow-2xl shadow-blue-500/25 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <span className="relative z-10 flex items-center gap-2">
                                        <FolderOpen className="w-5 h-5" />
                                        {t('hero.cta.primary') || "View Projects"}
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Link>
                            </motion.div>

                            <div className="relative w-full sm:w-auto">
                                <motion.button
                                    ref={btnRef}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setShowFormats(!showFormats)}
                                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-3 transition-all"
                                >
                                    <Download className="w-5 h-5 text-white" />
                                    {t('hero.download') || "Download Resume"}
                                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFormats ? 'rotate-180' : ''}`} />
                                </motion.button>

                                <FormatDropdown
                                    show={showFormats}
                                    anchorRef={btnRef}
                                    onClose={() => setShowFormats(false)}
                                    onDownload={handleDownload}
                                />
                            </div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full sm:w-auto"
                            >
                                <Link
                                    href="/certifications"
                                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-2xl font-bold shadow-xl shadow-fuchsia-500/25 flex items-center justify-center gap-3 transition-all"
                                >
                                    <Award className="w-5 h-5" />
                                    Certifications
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        className="flex-1 w-full max-w-xl lg:max-w-none flex justify-center lg:justify-end"
                    >
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-[var(--primary)] via-[var(--secondary)] to-cyan-500 rounded-[3rem] blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 animate-pulse" />
                            <div className="absolute -inset-4 bg-gradient-to-bl from-purple-500 to-pink-500 rounded-[3rem] blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity duration-700" />

                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-[280px] lg:h-[280px] rounded-[2.5rem] bg-white/10 dark:bg-black/20 backdrop-blur-3xl border border-white/20 dark:border-white/5 p-3 shadow-2xl overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-full border border-white/5 rounded-[2.5rem] pointer-events-none" />

                                <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-2 border-white/30 dark:border-white/10 shadow-inner">
                                    <Image
                                        src="/image2.png"
                                        alt={PERSONAL_INFO.name}
                                        fill
                                        className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 1024px) 320px, 420px"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                                </div>

                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-8 -right-8 glass px-4 py-2 rounded-2xl shadow-xl border border-white/20 dark:border-white/10 flex items-center gap-2 z-20 group-hover:-translate-x-4 transition-transform duration-500"
                                >
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                                    <span className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-wider">React Developer</span>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    className="absolute bottom-12 -left-8 glass px-4 py-2 rounded-2xl shadow-xl border border-white/20 dark:border-white/10 flex items-center gap-2 z-20 group-hover:translate-x-4 transition-transform duration-500"
                                >
                                    <div className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
                                    <span className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-wider">AI Engineer</span>
                                </motion.div>
                            </div>

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] pointer-events-none opacity-20">
                                <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                                <div className="absolute bottom-20 right-5 w-3 h-3 bg-purple-400 rounded-full animate-float-medium" />
                                <div className="absolute top-1/4 right-0 w-2 h-2 bg-cyan-400 rounded-full animate-float-slow" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="w-full border-t border-gray-200/50 dark:border-gray-700/40 pt-8 pb-12"
                >
                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-gray-600 dark:text-gray-400 font-medium">
                        <span className="text-[20px] md:text-xs whitespace-nowrap font-black uppercase tracking-widest text-gray-400">Certified by:</span>
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
                            <div className="flex items-center gap-[1px] text-[20px] font-black tracking-tighter hover:scale-110 transition-transform duration-300 cursor-default">
                                <span className="text-[#4285F4]">G</span>
                                <span className="text-[#EA4335]">o</span>
                                <span className="text-[#FBBC05]">o</span>
                                <span className="text-[#4285F4]">g</span>
                                <span className="text-[#34A853]">l</span>
                                <span className="text-[#EA4335]">e</span>
                            </div>

                            <span className="text-[20px] md:text-sm font-black tracking-tighter text-[#0668E1] hover:scale-110 transition-transform duration-300 cursor-default">META</span>
                            <span className="text-[20px] md:text-sm font-black tracking-tighter text-[#052FAD] hover:scale-110 transition-transform duration-300 cursor-default">IBM</span>
                            <span className="text-[20px] md:text-sm font-black tracking-tighter text-[#0056D2] hover:scale-110 transition-transform duration-300 cursor-default">COURSERA</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
