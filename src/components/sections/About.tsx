"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.3 });

    const text = "I am a creative developer based in Indonesia, dedicated to building premium digital products that combine aesthetic excellence with technical performance. My approach is rooted in minimalism, focus, and an obsession with micro-interactions.";

    const words = text.split(" ");

    return (
        <section id="about" className="relative z-10 bg-black py-40 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-20">
                <div className="space-y-8">
                    <h3 className="font-syne text-xs uppercase tracking-[0.4em] opacity-30">About Me</h3>
                    <div className="w-20 h-[1px] bg-white/20" />
                    <p className="font-manrope text-sm opacity-50 max-w-xs leading-relaxed">
                        Beyond code, I focus on the emotional resonance of digital interfaces. Every pixel and every motion serves a purpose.
                    </p>
                </div>

                <div ref={ref} className="space-y-12">
                    <h2 className="font-syne text-[clamp(2rem,5vw,4rem)] font-bold tracking-tight leading-[1.1]">
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0.1, y: 10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.1, y: 10 }}
                                transition={{ delay: i * 0.02, duration: 0.5 }}
                                className="inline-block mr-[0.2em]"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h2>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                        className="h-[1px] w-full bg-gradient-to-r from-white/20 via-white to-white/20 origin-left"
                    />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
                        {[
                            { label: "Location", value: "Indonesia" },
                            { label: "Focus", value: "Next.js / Motion" },
                            { label: "Status", value: "Available" },
                            { label: "Experience", value: "5+ Years" },
                        ].map((stat, i) => (
                            <div key={i} className="space-y-2">
                                <span className="text-[10px] uppercase tracking-widest opacity-30">{stat.label}</span>
                                <p className="font-syne text-lg font-bold">{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
