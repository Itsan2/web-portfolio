"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Magnetic from "./Magnetic";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 w-full z-[9000] px-6 py-6 transition-all duration-500",
                    scrolled ? "py-4" : "py-8"
                )}
            >
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Magnetic strength={0.2}>
                        <Link
                            href="/"
                            className="font-syne text-2xl font-bold tracking-tighter group flex items-center gap-2"
                        >
                            <span className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-sm group-hover:rotate-[360deg] transition-transform duration-700">it</span>
                            <span>Itsanfolio</span>
                        </Link>
                    </Magnetic>

                    <Magnetic strength={0.4}>
                        <button
                            onClick={() => setIsOpen(true)}
                            className="flex items-center gap-4 group"
                            data-cursor="Open"
                        >
                            <span className="text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Menu</span>
                            <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <MenuIcon size={20} />
                            </div>
                        </button>
                    </Magnetic>
                </div>
            </nav>

            <FullscreenMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}

function FullscreenMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const navLinks = [
        { title: "Home", href: "/" },
        { title: "Projects", href: "#projects" },
        { title: "About", href: "#about" },
        { title: "Services", href: "#services" },
        { title: "Contact", href: "#contact" },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ clipPath: "inset(0 0 100% 0)" }}
                    animate={{ clipPath: "inset(0 0 0 0)" }}
                    exit={{ clipPath: "inset(0 0 100% 0)" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[10000] bg-[#0A0A0A] flex flex-col p-12 overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <span className="font-syne text-xl font-bold opacity-30 tracking-tighter">Itsanfolio / MENU</span>
                        <button
                            onClick={onClose}
                            className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                            data-cursor="Close"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-20">
                        {/* Links */}
                        <div className="flex flex-col items-center md:items-start gap-4">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.title}
                                    initial={{ y: 80, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                                    className="overflow-hidden"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={onClose}
                                        className="font-syne text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tighter hover:italic hover:pl-8 transition-all duration-500 block leading-none"
                                    >
                                        {link.title}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Info */}
                        <div className="flex flex-col gap-12 max-w-xs text-center md:text-left">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="space-y-4"
                            >
                                <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30">Selection</h4>
                                <p className="font-manrope text-sm opacity-60 leading-relaxed">
                                    Currently available for high-end digital projects and creative engineering.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="space-y-4"
                            >
                                <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30">Connect</h4>
                                <div className="flex flex-col gap-2">
                                    <a href="https://itsanfolio.com" target="_blank" className="font-syne text-lg hover:underline decoration-1 underline-offset-4">WhatsApp</a>
                                    <a href="https://itsanfolio.com" className="font-syne text-lg hover:underline decoration-1 underline-offset-4">itsanfolio.com</a>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-end border-t border-white/5 pt-12 mt-auto">
                        <span className="text-[10px] opacity-20">© 2026 ITSANFOLIO STUDIO</span>
                        <div className="flex gap-8">
                            <span className="text-[10px] opacity-20">NEXT.JS / TS / MOTION / GSAP</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
