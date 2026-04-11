"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Globe, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { FOOTER_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/portfolio-content";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialIconMap = {
    linkedin: Linkedin,
    github: Github,
    portfolio: Globe,
    email: Mail,
  };

  const socials = SOCIAL_LINKS.map((social) => ({
    ...social,
    icon: socialIconMap[social.kind],
    color:
      social.kind === "linkedin"
        ? "#0077b5"
        : social.kind === "github"
          ? "#333"
          : social.kind === "portfolio"
            ? "#2563eb"
            : "#ea4335",
    text: "text-white",
  }));

  const services = [
    "React & Next.js Apps",
    "UI/UX Implementation",
    "Django & REST APIs",
    "AI Feature Integration",
  ];

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-20 left-1/4 w-60 h-60 bg-blue-400/5 dark:bg-blue-500/3 rounded-full blur-[80px]" />
        <div className="absolute -bottom-10 right-1/3 w-40 h-40 bg-purple-400/5 dark:bg-purple-500/3 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-2"
          >
            <Link href="/" className="inline-block mb-6 group">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] inline-block"
              >
                {PERSONAL_INFO.name}
              </motion.span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: "spring" as const, stiffness: 300, damping: 20 }}
                  whileHover={{ scale: 1.1, y: -3, filter: "brightness(1.1)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{ backgroundColor: social.color }}
                  className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center ${social.text} transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg`}
                  title={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link, i: number) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[var(--primary)] transition-colors text-sm hover:translate-x-1 inline-block transition-transform"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((link: string, i: number) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <span className="text-gray-600 dark:text-gray-400 hover:text-[var(--primary)] transition-colors cursor-pointer text-sm hover:translate-x-1 inline-block transition-transform">
                    {link}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent origin-left"
        />

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-sm text-gray-500 dark:text-gray-500"
          >
            {"\u00A9"} {new Date().getFullYear()} {PERSONAL_INFO.name} All rights reserved.
          </motion.p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            animate={{ y: [0, -4, 0] }}
            transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
            className="p-3 rounded-full bg-gray-50 dark:bg-gray-900 text-gray-500 hover:bg-[var(--primary)] hover:text-white transition-all shadow-sm hover:shadow-lg hover:shadow-blue-500/20"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
