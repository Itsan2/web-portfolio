"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Zap,
    Layers,
    Cpu,
    Search,
    Layout,
    ArrowRight
} from "lucide-react";

const services = [
    {
        title: "Interactive Web Experiences",
        desc: "Merging motion design with front-end engineering to create memorable digital journeys.",
        icon: Zap,
    },
    {
        title: "Next.js Development",
        desc: "Building scalable, high-performance applications with the latest framework features.",
        icon: Layers,
    },
    {
        title: "Motion & Micro-interactions",
        desc: "Crafting fluid animations that guide users and elevate the overall brand perception.",
        icon: Cpu,
    },
    {
        title: "Performance & SEO",
        desc: "Optimizing every byte to ensure lightning-fast speeds and top-tier search visibility.",
        icon: Search,
    },
    {
        title: "UI Engineering Systems",
        desc: "Developing robust, reusable component libraries that maintain design consistency.",
        icon: Layout,
    },
];

export default function Services() {
    return (
        <section id="services" className="relative z-10 bg-[#060606] py-40 px-6">
            <div className="max-w-7xl mx-auto space-y-20">
                <div className="max-w-2xl space-y-6">
                    <h3 className="font-syne text-xs uppercase tracking-[0.4em] opacity-30">Capabilities</h3>
                    <h2 className="font-syne text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tighter leading-none">
                        ENGINEERING <br />THE <span className="italic underline decoration-1 underline-offset-8">EXTRAORDINARY.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/5 border border-white/5">
                    {services.map((service, i) => (
                        <div
                            key={service.title}
                            className="group p-12 bg-[#060606] hover:bg-white/5 transition-colors duration-500 relative overflow-hidden"
                        >
                            <service.icon className="w-10 h-10 mb-8 opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                            <h3 className="font-syne text-2xl font-bold mb-4 tracking-tight">{service.title}</h3>
                            <p className="font-manrope text-sm opacity-40 leading-relaxed mb-8">
                                {service.desc}
                            </p>

                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                                Learn More <ArrowRight size={12} />
                            </div>

                            {/* Decorative Number */}
                            <span className="absolute top-8 right-8 text-4xl font-syne font-black opacity-[0.02] group-hover:opacity-[0.05]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
