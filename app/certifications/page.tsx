"use client"

import React, { useMemo, useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ExternalLink, Search, SlidersHorizontal, ArrowLeft, Calendar, Building2 } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useSiteData } from '@/components/SiteDataProvider'
import { FALLBACK_CERTIFICATIONS } from '@/lib/portfolio-content'

type SortOption = "newest" | "oldest" | "name-asc" | "name-desc"

function CertificationsContent() {
    const { snapshot } = useSiteData()
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const serviceParam = searchParams.get("service")
    const categoryParam = searchParams.get("category")
    const orgParam = searchParams.get("org")
    const qParam = searchParams.get("q")

    type Cert = {
        name: string
        org: string
        category: string
        date: string
        credentialUrl: string
        colorFrom: string
        colorTo: string
    }

    const certifications: Cert[] = useMemo(() => {
        if (snapshot?.certifications?.length) {
            return snapshot.certifications.map((c) => ({
                name: c.name,
                org: c.organization,
                category: c.category || "Other",
                date: c.date || "",
                credentialUrl: c.credential_url || "#",
                colorFrom: c.color_from || "var(--primary)",
                colorTo: c.color_to || "var(--secondary)",
            }))
        }
        return FALLBACK_CERTIFICATIONS.map((c) => ({
            name: c.name,
            org: c.org,
            category: c.category,
            date: c.date || "",
            credentialUrl: c.credentialUrl,
            colorFrom: c.colorFrom,
            colorTo: c.colorTo,
        }))
    }, [snapshot])

    const organizationsList = useMemo(() => {
        const u = new Set(certifications.map((c) => c.org))
        return ["All", ...Array.from(u).sort()]
    }, [certifications])

    const categoriesList = useMemo(() => {
        const u = new Set(certifications.map((c) => c.category))
        return ["All", ...Array.from(u).sort()]
    }, [certifications])

    const [sortBy, setSortBy] = useState<SortOption>("name-asc")
    const searchQuery = qParam || ""
    const normalizedCategory = categoryParam || serviceParam
    const selectedCategory = useMemo(() => {
        if (!normalizedCategory) return "All"
        return categoriesList.find((cat) => cat.toLowerCase().replace(/\s+/g, '-') === normalizedCategory.toLowerCase()) || "All"
    }, [categoriesList, normalizedCategory])
    const selectedOrg = useMemo(() => {
        if (!orgParam) return "All"
        return organizationsList.find((org) => org.toLowerCase() === orgParam.toLowerCase()) || "All"
    }, [orgParam, organizationsList])

    const updateParams = (updates: Record<string, string | null>) => {
        const params = new URLSearchParams(searchParams.toString())
        Object.entries(updates).forEach(([key, value]) => {
            if (!value) {
                params.delete(key)
                return
            }
            params.set(key, value)
        })

        const next = params.toString()
        router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false })
    }

    const toParamSlug = (value: string) => value.toLowerCase().replace(/\s+/g, '-')

    const filteredCerts = useMemo(() => {
        const result = certifications.filter(cert => {
            const orgMatch = selectedOrg === "All" || cert.org === selectedOrg
            const catMatch = selectedCategory === "All" || cert.category === selectedCategory
            const searchMatch = searchQuery === "" ||
                cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cert.org.toLowerCase().includes(searchQuery.toLowerCase())
            return orgMatch && catMatch && searchMatch
        })

        result.sort((a, b) => {
            switch (sortBy) {
                case "newest": return (b.date || "").localeCompare(a.date || "")
                case "oldest": return (a.date || "").localeCompare(b.date || "")
                case "name-asc": return a.name.localeCompare(b.name)
                case "name-desc": return b.name.localeCompare(a.name)
                default: return 0
            }
        })

        return result
    }, [certifications, selectedOrg, selectedCategory, sortBy, searchQuery])

    const orgBadgeClass = (org: string) => {
        switch (org) {
            case "Google": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            case "Meta": return "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300"
            case "IBM": return "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300"
            default: return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
        }
    }

    const formatDate = (dateStr: string) => {
        if (!/^\d{4}-\d{2}$/.test(dateStr)) return "Verified"
        const [year, month] = dateStr.split('-')
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        return `${months[parseInt(month) - 1]} ${year}`
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-400/10 dark:bg-purple-500/5 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <Link
                        href="/#skills"
                        className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-blue-600 rounded-lg text-white">
                                    <Award className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    Professional Credentials
                                </span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
                                Certifications
                            </h1>
                            <p className="mt-2 text-base text-gray-600 dark:text-gray-300 max-w-lg">
                                Verified credentials across frontend engineering, React, backend, UI/UX, AI, and data.
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{certifications.length}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wider">Total Certifications</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 mb-8 space-y-4"
                >
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search certifications..."
                                value={searchQuery}
                                onChange={(e) => updateParams({ q: e.target.value || null })}
                                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-white"
                            />
                        </div>
                        <div className="relative">
                            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as SortOption)}
                                className="w-full sm:w-48 pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none text-gray-900 dark:text-white"
                            >
                                <option value="name-asc">Name A-Z</option>
                                <option value="name-desc">Name Z-A</option>
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1.5">
                            <Building2 className="w-3 h-3" /> Organization
                        </span>
                        <div className="flex flex-wrap gap-2 mt-1.5">
                            {organizationsList.map(org => (
                                <button
                                    key={org}
                                    onClick={() => updateParams({ org: org === "All" ? null : org })}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedOrg === org
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600'
                                        }`}
                                >
                                    {org}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1.5">
                            <Award className="w-3 h-3" /> Skill Area
                        </span>
                        <div className="flex flex-wrap gap-2 mt-1.5">
                            {categoriesList.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => updateParams({
                                        category: cat === "All" ? null : toParamSlug(cat),
                                        service: null,
                                    })}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedCategory === cat
                                        ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25'
                                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <div className="mb-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        Showing <span className="font-bold text-gray-900 dark:text-white">{filteredCerts.length}</span> of {certifications.length} certifications
                    </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout">
                        {filteredCerts.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } }}
                                whileHover={{
                                    y: -5,
                                    boxShadow: "0 20px 40px -15px rgba(0,0,0,0.1)",
                                    transition: { type: "spring", stiffness: 300, damping: 20 }
                                }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group relative bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-100 dark:hover:border-blue-900/50 transition-colors"
                            >
                                <div
                                    className="h-2 group-hover:h-3 transition-all duration-300"
                                    style={{
                                        backgroundImage: `linear-gradient(to right, ${cert.colorFrom}, ${cert.colorTo})`,
                                    }}
                                />

                                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="p-6 relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${orgBadgeClass(cert.org)} ring-1 ring-inset ring-black/5`}>
                                            {cert.org}
                                        </span>
                                        <div className="flex items-center gap-1.5 text-gray-400 text-[10px] font-medium bg-gray-50 dark:bg-gray-800/50 px-2 py-1 rounded-md">
                                            <Calendar className="w-3 h-3" />
                                            {formatDate(cert.date)}
                                        </div>
                                    </div>

                                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {cert.name}
                                    </h3>

                                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                                        {cert.category}
                                    </p>

                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all group/link w-full justify-center"
                                    >
                                        View Credential
                                        <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredCerts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <Award className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No certifications found</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Try adjusting your filters or search query.</p>
                        <button
                            onClick={() => updateParams({ org: null, category: null, service: null, q: null })}
                            className="mt-4 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        >
                            Clear all filters
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    )
}

export default function CertificationsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
                <div className="animate-pulse text-gray-400">Loading certifications...</div>
            </div>
        }>
            <CertificationsContent />
        </Suspense>
    )
}
