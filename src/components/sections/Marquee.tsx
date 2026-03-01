"use client";

import { motion } from "framer-motion";

const items = [
    "NEXT.JS", "TYPESCRIPT", "FRAMER MOTION", "TAILWIND CSS", "GSAP",
    "THREE.JS", "WEBGL", "REDUX", "NODE.JS", "POSTGRESQL", "DOCKER",
    "PRISMIC", "STRAPI", "SHOPIFY", "STORYBOOK"
];

export default function Marquee() {
    return (
        <section className="relative z-10 bg-black pb-40 overflow-hidden border-b border-white/5">
            <div className="flex select-none overflow-hidden">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                    className="flex flex-nowrap gap-12 whitespace-nowrap px-6"
                >
                    {items.map((item, i) => (
                        <span
                            key={i}
                            className="font-syne text-8xl md:text-[10rem] font-black tracking-tighter opacity-[0.03] hover:opacity-100 transition-opacity cursor-default"
                        >
                            {item}
                        </span>
                    ))}
                    {/* Duplicate for seamless loop */}
                    {items.map((item, i) => (
                        <span
                            key={`dup-${i}`}
                            className="font-syne text-8xl md:text-[10rem] font-black tracking-tighter opacity-[0.03] hover:opacity-100 transition-opacity cursor-default"
                        >
                            {item}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
