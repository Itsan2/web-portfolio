"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative z-10 bg-black pt-40 pb-20 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto space-y-40">
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ y: "100%" }}
                        whileInView={{ y: 0 }}
                        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                        className="text-huge font-syne text-center"
                    >
                        ITSANFOLIO
                    </motion.h1>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end gap-20">
                    <div className="space-y-12 max-w-sm">
                        <div className="space-y-4">
                            <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30">Studio</h4>
                            <p className="font-manrope text-sm opacity-50 leading-relaxed">
                                Independent creative developer focusing on premium digital engineering and interactive design.
                            </p>
                        </div>
                        <p className="text-[10px] opacity-20">© 2026 ALL RIGHTS RESERVED</p>
                    </div>

                    <div className="flex flex-wrap gap-20">
                        <div className="space-y-4">
                            <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30">Socials</h4>
                            <div className="flex flex-col gap-2 font-syne text-lg">
                                <a href="#" className="hover:underline underline-offset-4">LinkedIn</a>
                                <a href="#" className="hover:underline underline-offset-4">Dribbble</a>
                                <a href="#" className="hover:underline underline-offset-4">Instagram</a>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30">Navigation</h4>
                            <div className="flex flex-col gap-2 font-syne text-lg">
                                <a href="#projects" className="hover:underline underline-offset-4">Projects</a>
                                <a href="#about" className="hover:underline underline-offset-4">About</a>
                                <a href="#contact" className="hover:underline underline-offset-4">Contact</a>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="w-20 h-20 border border-white/10 rounded-full flex flex-col items-center justify-center gap-2 hover:bg-white hover:text-black transition-all group"
                        data-cursor="Top"
                    >
                        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                        <span className="text-[8px] uppercase font-bold tracking-widest">Back</span>
                    </button>
                </div>

                <div className="flex justify-between items-center text-[8px] uppercase tracking-[0.5em] opacity-10 font-bold pt-20 border-t border-white/5">
                    <span>DESIGNED BY ITSANFOLIO</span>
                    <span>BUILT WITH NEXT.JS & MOTION</span>
                    <span>2026 EDITION</span>
                </div>
            </div>
        </footer>
    );
}
