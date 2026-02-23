"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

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
        "hero.badge": "Available for Consultation",
        "hero.title": "Hello I'm",
        "hero.subtitle": "I architect AI Powered high-performance enterprise systems.",
        "hero.cta.primary": "Book Strategy Call",
        "hero.cta.secondary": "View Selected Work",
        "services.title": "Technical Leadership & Strategy",
        "services.subtitle": "I don't just write code. I build the systems that build your business.",
    },
    bn: {
        "nav.home": "হোম",
        "nav.services": "সেবাসমূহ",
        "nav.projects": "প্রজেক্টস",
        "nav.about": "আমার সম্পর্কে",
        "nav.contact": "যোগাযোগ",
        "hero.badge": "পরামর্শের জন্য উপলব্ধ",
        "hero.title": "এআই, সিকিউরিটি এবং ফাইন্যান্সের সমন্বয়ে এন্টারপ্রাইজ আর্কিটেকচার",
        "hero.subtitle": "মেটা সার্টিফাইড সফটওয়্যার ইঞ্জিনিয়ার এবং ইসাকাআইটি অডিটর। আমি উচ্চ-ক্ষমতাসম্পন্ন এন্টারপ্রাইজ সিস্টেম এবং বুদ্ধিমান ফিনটেক পণ্য—যেমন ক্যাশ ইনসেনটিভ সলিউশন—তৈরি করি যা প্রযুক্তিগত উদ্ভাবন এবং مالیاتی কমপ্লায়েন্সের মধ্যে সেতুবন্ধন তৈরি করে।",
        "hero.cta.primary": "স্ট্র্যাটেজি কল বুক করুন",
        "hero.cta.secondary": "বাছাই করা কাজ দেখুন",
        "services.title": "প্রযুক্তিগত নেতৃত্ব এবং কৌশল",
        "services.subtitle": "আমি শুধু কোড লিখি না। আমি এমন সিস্টেম তৈরি করি যা আপনার ব্যবসা গড়ে তোলে।",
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

    const t = (key: string) => {
        return translations[language][key] || ""
    }

    // We can still provide the context with default values during SSR
    // The useEffect will update the state on the client side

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
