"use client"

import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { useSiteData } from '@/components/SiteDataProvider'
import { apiPost } from '@/lib/api'

export default function Contact() {
    const { t } = useLanguage()
    const { snapshot } = useSiteData()
    const contact = snapshot?.content?.contact

    const subjects: string[] = useMemo(
        () => contact?.subjects || ["Strategic Consultancy", "Fractional CTO Services", "Project Development", "Other"],
        [contact?.subjects]
    )

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [subject, setSubject] = useState(subjects[0] || "Other")
    const [message, setMessage] = useState("")
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus("sending")
        try {
            await apiPost("/contact/messages", { name, email, subject, message })
            setStatus("sent")
            setName("")
            setEmail("")
            setSubject(subjects[0] || "Other")
            setMessage("")
        } catch {
            setStatus("error")
        }
    }

    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
            {/* Animated Concentric Rings Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
                {Array.from({ length: 4 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full border-2 border-blue-300/40 dark:border-blue-400/20"
                        style={{
                            width: `${200 + i * 150}px`,
                            height: `${200 + i * 150}px`,
                        }}
                        animate={{
                            scale: [1, 1.05, 1],
                            opacity: [0.2, 0.4, 0.2],
                            rotate: [0, i % 2 === 0 ? 10 : -10, 0],
                        }}
                        transition={{
                            duration: 6 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.5,
                        }}
                    />
                ))}
                <motion.div
                    className="absolute w-40 h-40 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-[60px]"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-cyan-300/30 dark:from-cyan-500/10 to-transparent" />
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-purple-300/30 dark:from-purple-500/10 to-transparent" />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                        {contact?.title || t('contact.title') || "Get In Touch"}
                    </h2>
                    <p className="mt-2 text-base text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                        {contact?.subtitle || t('contact.subtitle') || "Ready to scale your technology? Let's discuss."}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-[var(--primary)] rounded-2xl p-8 text-white shadow-xl relative overflow-hidden"
                    >
                        {/* Floating decoration */}
                        <motion.div
                            animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"
                        />
                        <motion.div
                            animate={{ y: [0, 8, 0], x: [0, -5, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"
                        />

                        <h3 className="text-xl font-bold mb-6 relative">Contact Information</h3>

                        <div className="space-y-6 relative">
                            {[
                                { icon: Mail, label: "Email", value: contact?.email || "arif@example.com" },
                                { icon: Phone, label: "Phone", value: contact?.phone || "+880 1XXX XXXXXX" },
                                { icon: MapPin, label: "Location", value: contact?.location || "Dhaka, Bangladesh" },
                            ].map((item, i) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.2 }}
                                    className="flex items-start gap-4"
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="p-2 bg-white/10 rounded-lg"
                                    >
                                        <item.icon className="w-5 h-5" />
                                    </motion.div>
                                    <div>
                                        <h4 className="font-semibold text-base opacity-90">{item.label}</h4>
                                        <p className="mt-0.5 text-sm opacity-75">{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/20 relative">
                            <h4 className="font-semibold text-sm mb-3">Connect on Socials</h4>
                            <div className="flex gap-3">
                                {(contact?.socials || [
                                    { label: "LinkedIn", href: "#" },
                                    { label: "GitHub", href: "#" },
                                    { label: "Twitter", href: "#" },
                                ]).map((social: { label: string; href?: string }, i: number) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href || "#"}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 + i * 0.08 }}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        className="px-3 py-1.5 bg-white/10 rounded-md hover:bg-white/20 transition-colors text-xs font-medium"
                                    >
                                        {social.label}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <form className="space-y-4" onSubmit={onSubmit}>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="group">
                                    <label htmlFor="name" className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 group-focus-within:text-[var(--primary)] transition-colors">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all text-sm"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="group">
                                    <label htmlFor="email" className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 group-focus-within:text-[var(--primary)] transition-colors">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all text-sm"
                                        placeholder="john@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label htmlFor="subject" className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 group-focus-within:text-[var(--primary)] transition-colors">Subject</label>
                                <select
                                    id="subject"
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all text-sm"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                >
                                    {subjects.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="group">
                                <label htmlFor="message" className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 group-focus-within:text-[var(--primary)] transition-colors">Message</label>
                                <textarea
                                    id="message"
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none transition-all text-sm resize-none"
                                    placeholder="Tell me about your project..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === "sending"}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="relative w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60 overflow-hidden"
                            >
                                {/* Ripple overlay */}
                                <span className="absolute inset-0 bg-white/10 opacity-0 active:opacity-100 transition-opacity" />
                                <AnimatePresence mode="wait">
                                    {status === "sending" ? (
                                        <motion.span key="sending" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block" />
                                            Sending...
                                        </motion.span>
                                    ) : status === "sent" ? (
                                        <motion.span key="sent" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2 text-green-400">
                                            <CheckCircle2 className="w-4 h-4" /> Message Sent!
                                        </motion.span>
                                    ) : status === "error" ? (
                                        <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            Failed — Try Again
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                                            Send Message <Send className="w-4 h-4" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
