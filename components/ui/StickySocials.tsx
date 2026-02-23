"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Facebook, Github } from 'lucide-react'

export default function StickySocials() {
    const socials = [
        { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn", color: "#0077b5", text: "text-white" },
        { icon: Twitter, href: "https://twitter.com/", label: "Twitter", color: "#1DA1F2", text: "text-white" },
        { icon: Facebook, href: "https://facebook.com/", label: "Facebook", color: "#1877f2", text: "text-white" },
        { icon: Github, href: "https://github.com/", label: "GitHub", color: "#333", text: "text-white" },
    ]

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
            <div className="flex flex-col gap-4 p-2 rounded-2xl bg-white/10 dark:bg-gray-900/10 backdrop-blur-md border border-gray-200/20 dark:border-gray-800/20 shadow-2xl">
                {socials.map((social, i) => (
                    <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        whileHover={{
                            scale: 1.1,
                            x: -4,
                            filter: "brightness(1.1)",
                        }}
                        style={{ backgroundColor: social.color }}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${social.text} transition-all duration-300 shadow-lg`}
                        title={social.label}
                    >
                        <social.icon className="w-5 h-5" />
                    </motion.a>
                ))}
            </div>

            {/* Vertical Line */}
            <motion.div
                initial={{ height: 0 }}
                animate={{ height: 80 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="w-px bg-gradient-to-b from-gray-300 dark:from-gray-700 to-transparent mx-auto mt-2"
            />
        </div>
    )
}
