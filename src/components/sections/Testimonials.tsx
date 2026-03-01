"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        quote: "Itsan2 is a bridge between design and code. Their ability to translate complex animations into performant React code is unparalleled.",
        author: "Elena Rossi",
        role: "Design Director @ Aura",
    },
    {
        quote: "Working with Itsan2 changed how we think about the web. The portfolio they built for us became our biggest conversion tool.",
        author: "Marcus Chen",
        role: "Founder @ Nova",
    },
    {
        quote: "Attention to detail is an understatement. Itsan2 obsesses over every transition until it feels like natural motion.",
        author: "Sarah Jenkins",
        role: "Product Lead @ Zenith",
    },
];

export default function Testimonials() {
    return (
        <section className="relative z-10 bg-black py-40 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h3 className="font-syne text-xs uppercase tracking-[0.4em] opacity-30 mb-20 text-center">Recognition</h3>

                <div className="space-y-32">
                    {testimonials.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="max-w-4xl mx-auto space-y-12 text-center"
                        >
                            <h2 className="font-syne text-[clamp(1.5rem,4vw,3.5rem)] font-medium leading-tight italic tracking-tightest opacity-80">
                                "{item.quote}"
                            </h2>
                            <div className="space-y-2">
                                <p className="font-syne text-xl font-bold">{item.author}</p>
                                <p className="font-manrope text-xs uppercase tracking-[0.3em] opacity-30">{item.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
