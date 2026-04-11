"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'

type Language = 'en' | 'bn'

interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        "nav.home": "Home",
        "nav.services": "Services",
        "nav.projects": "Projects",
        "nav.about": "About",
        "nav.contact": "Contact",
        "hero.badge": "Open to React, Frontend & AI Roles",
        "hero.title": "Full-Stack, UI/UX & AI Engineer",
        "hero.subtitle": "Results-driven React Developer and AI Engineer with recent professional experience building production-ready web applications, AI-powered features, and user-centered digital products.",
        "hero.cta.primary": "View Projects",
        "hero.download": "Download Resume",
        "services.title": "Product Engineering Services",
        "services.subtitle": "Frontend, full-stack, UI/UX, and AI product delivery grounded in real business use cases.",
        "about.subtitle": "About Me",
        "about.title": "Building Modern Products with Strong UI/UX and Engineering Depth",
        "contact.title": "Let's Build Something Useful",
        "contact.subtitle": "Available for frontend, full-stack, UI/UX, and AI product work.",
        "experience.title": "Professional Experience",
        "experience.subtitle": "Recent professional roles and long-term production ownership.",
        "projects.title": "Selected Projects",
        "projects.subtitle": "Production-ready apps, business systems, and AI-powered products.",
    },
    bn: {
        "nav.home": "Home",
        "nav.services": "Services",
        "nav.projects": "Projects",
        "nav.about": "About",
        "nav.contact": "Contact",
        "hero.badge": "Open to React, Frontend & AI Roles",
        "hero.title": "Full-Stack, UI/UX & AI Engineer",
        "hero.subtitle": "Results-driven React Developer and AI Engineer with recent professional experience building production-ready web applications, AI-powered features, and user-centered digital products.",
        "hero.cta.primary": "View Projects",
        "hero.download": "Download Resume",
        "services.title": "Product Engineering Services",
        "services.subtitle": "Frontend, full-stack, UI/UX, and AI product delivery grounded in real business use cases.",
        "about.subtitle": "About Me",
        "about.title": "Building Modern Products with Strong UI/UX and Engineering Depth",
        "contact.title": "Let's Build Something Useful",
        "contact.subtitle": "Available for frontend, full-stack, UI/UX, and AI product work.",
        "experience.title": "Professional Experience",
        "experience.subtitle": "Recent professional roles and long-term production ownership.",
        "projects.title": "Selected Projects",
        "projects.subtitle": "Production-ready apps, business systems, and AI-powered products.",
    }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('en')
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
        const saved = localStorage.getItem('language') as Language
        if (saved) setLanguage(saved)
    }, [])

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang)
        localStorage.setItem('language', lang)
    }

    const t = (key: string) => translations[language][key] || ""

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {mounted ? children : <div className="invisible">{children}</div>}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}
