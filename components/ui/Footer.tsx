"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Linkedin, Twitter, Facebook, Github } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteData } from "@/components/SiteDataProvider";

export default function Footer() {
  const { snapshot } = useSiteData();
  const footer = snapshot?.content?.footer || {};

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const brandText = footer?.brand?.text || "Abdullah Al Rajin";

  const socials = [
    { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn", color: "#0077b5", text: "text-white" },
    { icon: Twitter, href: "https://twitter.com/", label: "Twitter", color: "#1DA1F2", text: "text-white" },
    { icon: Facebook, href: "https://facebook.com/", label: "Facebook", color: "#1877f2", text: "text-white" },
    { icon: Github, href: "https://github.com/", label: "GitHub", color: "#333", text: "text-white" },
  ];

  const quickLinks =
    footer.quick_links || ["Home", "About", "Services", "Experience", "Projects"];
  const services =
    footer.services || [
      "Fractional CTO",
      "SaaS Architecture",
      "Cloud Migration",
      "Mobile Ecosystems",
    ];

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-20 left-1/4 w-60 h-60 bg-blue-400/5 dark:bg-blue-500/3 rounded-full blur-[80px]" />
        <div className="absolute -bottom-10 right-1/3 w-40 h-40 bg-purple-400/5 dark:bg-purple-500/3 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-2"
          >
            <Link href={footer?.brand?.href || "/"} className="inline-block mb-6 group">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] inline-block"
              >
                {brandText}
              </motion.span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
              {footer.blurb ||
                "Empowering businesses with scalable technology strategies. From architecture to execution, I help you build the future."}
            </p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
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

          {/* Quick Links */}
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
              {quickLinks.map((link: string, i: number) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-600 dark:text-gray-400 hover:text-[var(--primary)] transition-colors text-sm hover:translate-x-1 inline-block transition-transform"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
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

        {/* Animated divider */}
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
            {"\u00A9"} {new Date().getFullYear()} {brandText} All rights reserved.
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
