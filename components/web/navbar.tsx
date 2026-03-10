"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, BookOpen, Search } from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Articles", href: "/blog" },
    { name: "Categories", href: "/categories" },
    { name: "About", href: "/about" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const handleScrollEvent = () => {
                setScrolled(window.scrollY > 20);
            };
            window.addEventListener("scroll", handleScrollEvent);
            return () => window.removeEventListener("scroll", handleScrollEvent);
        };
        handleScroll();
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-zinc-800/50 py-3 shadow-sm"
                : "bg-transparent py-6"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2 group">
                    <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="w-10 h-10 bg-linear-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20"
                    >
                        <BookOpen size={22} strokeWidth={2.5} />
                    </motion.div>
                    <div className="flex flex-col leading-none">
                        <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                            Insight<span className="text-indigo-600 dark:text-indigo-400">Hub</span>
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400 dark:text-zinc-500">
                            Tech & Design
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center bg-gray-100/50 dark:bg-zinc-900/50 rounded-full px-6 py-2 border border-gray-200/50 dark:border-zinc-800/50">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-all duration-300 relative group"
                            >
                                {link.name}
                                <motion.span
                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-indigo-600 rounded-full"
                                    whileHover={{ width: "100%" }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            </Link>
                        ))}
                    </div>
                    <div className="h-4 w-px bg-gray-300 dark:bg-zinc-700 mx-6" />
                    <button className="text-gray-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
                        <Search size={18} />
                    </button>
                </div>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="/subscribe"
                        className="relative group overflow-hidden px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-bold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 active:scale-95"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Subscribe
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-linear-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>
                </div>

                {/* Mobile menu button */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2 rounded-xl bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 cursor-pointer"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1] md:hidden"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="absolute top-full left-4 right-4 mt-2 p-4 bg-white dark:bg-zinc-900 rounded-3xl border border-gray-200 dark:border-zinc-800 shadow-2xl md:hidden overflow-hidden"
                        >
                            <div className="flex flex-col gap-2">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors group"
                                        >
                                            <span className="text-lg font-semibold text-gray-700 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-white">
                                                {link.name}
                                            </span>
                                            <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                        </Link>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800"
                                >
                                    <Link
                                        href="/subscribe"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center gap-2 w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-transform"
                                    >
                                        Join the Newsletter
                                        <ArrowRight size={20} />
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
