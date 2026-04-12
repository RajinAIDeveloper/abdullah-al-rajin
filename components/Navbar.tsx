"use client"

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Menu, X, Globe, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useLanguage } from './LanguageProvider'
import { PERSONAL_INFO } from '@/lib/portfolio-content'

const NAV_SECTIONS = ['home', 'skills', 'products', 'services', 'contact']

export default function Navbar() {
    const pathname = usePathname()
    const isHomePage = pathname === '/'
    const isProjectsPage = pathname === '/projects'
    const isCertificationsPage = pathname === '/certifications'
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const { theme, setTheme } = useTheme()
    const { t, language, setLanguage } = useLanguage()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Scroll-spy: detect which section is in viewport
    const updateActiveSection = useCallback(() => {
        const scrollPos = window.scrollY + 120 // offset for navbar height
        for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
            const el = document.getElementById(NAV_SECTIONS[i])
            if (el && el.offsetTop <= scrollPos) {
                setActiveSection(NAV_SECTIONS[i])
                return
            }
        }
        setActiveSection('home')
    }, [])

    useEffect(() => {
        if (!isHomePage) return
        window.addEventListener('scroll', updateActiveSection, { passive: true })
        // eslint-disable-next-line react-hooks/set-state-in-effect
        updateActiveSection()
        return () => window.removeEventListener('scroll', updateActiveSection)
    }, [isHomePage, updateActiveSection])

    if (!mounted) return null

    const currentActiveSection = isHomePage
        ? activeSection
        : isProjectsPage
            ? 'projects'
            : isCertificationsPage
                ? 'certifications'
                : 'home'

    const navLinks = isHomePage
        ? [
            { name: t('nav.home'), href: '#home', section: 'home' },
            { name: 'Skills', href: '#skills', section: 'skills' },
            { name: 'Products', href: '#products', section: 'products' },
            { name: t('nav.services'), href: '#services', section: 'services' },
            { name: t('nav.contact'), href: '#contact', section: 'contact' },
        ]
        : [
            { name: 'Home', href: '/', section: 'home' },
            { name: 'Skills', href: '/#skills', section: 'skills' },
            { name: 'Projects', href: '/projects', section: 'projects' },
            { name: 'Certifications', href: '/certifications', section: 'certifications' },
            { name: 'Contact', href: '/#contact', section: 'contact' },
        ]

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled
            ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg shadow-black/5 py-3'
            : 'bg-transparent py-5'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring" as const, stiffness: 400, damping: 15 }}
                            className="w-10 h-10 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg"
                        >
                            A
                        </motion.div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
                            {PERSONAL_INFO.name}
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1 bg-gray-100/70 dark:bg-gray-800/50 rounded-full px-1.5 py-1.5 backdrop-blur-sm">
                        {navLinks.map((link) => {
                            const isActive = currentActiveSection === link.section
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-white dark:bg-gray-700 rounded-full shadow-sm"
                                            transition={{ type: "spring" as const, stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <span className={`relative z-10 ${isActive
                                        ? 'text-[var(--primary)] font-semibold'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                        }`}>
                                        {link.name}
                                    </span>
                                </Link>
                            )
                        })}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Language Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
                            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle Language"
                        >
                            <div className="flex items-center gap-1.5 text-sm font-medium">
                                <Globe className="w-4 h-4" />
                                <span className="uppercase text-xs font-bold">{language}</span>
                            </div>
                        </motion.button>

                        {/* Theme Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95, rotate: 180 }}
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            <AnimatePresence mode="wait">
                                {theme === 'dark' ? (
                                    <motion.div
                                        key="sun"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Sun className="w-5 h-5" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="moon"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Moon className="w-5 h-5" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.button>

                        {/* CTA */}
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link href={isHomePage ? "#contact" : "/#contact"} className="px-5 py-2.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold rounded-full shadow-lg shadow-blue-500/25 transition-all">
                                Let&apos;s Talk
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="md:hidden p-2 text-gray-600 dark:text-gray-300"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                    <X className="w-6 h-6" />
                                </motion.div>
                            ) : (
                                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                    <Menu className="w-6 h-6" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800"
                    >
                        <div className="px-4 py-6 space-y-1">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05, type: "spring" as const, stiffness: 300, damping: 24 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={`block text-lg font-medium px-4 py-3 rounded-xl transition-all ${currentActiveSection === link.section
                                            ? 'text-[var(--primary)] bg-[var(--primary-soft)]'
                                            : 'text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                                            }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="pt-4 flex items-center gap-3 border-t border-gray-100 dark:border-gray-800 mt-2"
                            >
                                <button
                                    onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
                                    className="flex items-center gap-2 text-sm font-medium p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    <Globe className="w-4 h-4" />
                                    <span className="uppercase">{language}</span>
                                </button>
                                <button
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className="flex items-center gap-2 text-sm font-medium p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    {theme === 'dark' ? (
                                        <>
                                            <Sun className="w-4 h-4" /> Light Mode
                                        </>
                                    ) : (
                                        <>
                                            <Moon className="w-4 h-4" /> Dark Mode
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
