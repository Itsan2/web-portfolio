"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const projects = [
    {
        title: "Aura Fragrance",
        category: "Luxury E-Commerce",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
        year: "2024",
        role: "Lead Developer",
    },
    {
        title: "Nova Studio",
        category: "Creative Agency",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
        year: "2023",
        role: "Interactive Developer",
    },
    {
        title: "Kinetic UI",
        category: "Library / Tooling",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop",
        year: "2024",
        role: "Open Source",
    },
    {
        title: "Zenith Platform",
        category: "SaaS Dashboard",
        image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2070&auto=format&fit=crop",
        year: "2023",
        role: "UI Engineer",
    },
];

export default function Projects() {
    const [filter, setFilter] = useState("All");

    return (
        <section id="projects" className="relative z-10 bg-black py-40 px-6">
            <div className="max-w-7xl mx-auto space-y-20">
                <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                    <div className="space-y-6">
                        <h3 className="font-syne text-xs uppercase tracking-[0.4em] opacity-30">Selected Works</h3>
                        <h2 className="font-syne text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tighter leading-none">
                            PUSHING THE <br />BOUNDARY OF <br /><span className="italic">THE WEB.</span>
                        </h2>
                    </div>

                    <div className="flex gap-4">
                        {["All", "Web", "Creative", "SaaS"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setFilter(item)}
                                className={cn(
                                    "px-6 py-3 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest transition-all",
                                    filter === item ? "bg-white text-black border-white" : "hover:border-white/30"
                                )}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </div>

                <div className="flex justify-center pt-20">
                    <button className="group flex flex-col items-center gap-4">
                        <span className="text-[10px] uppercase font-bold tracking-[0.5em] opacity-30 group-hover:opacity-100 transition-opacity">View All Projects</span>
                        <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all">
                            <ArrowUpRight size={20} />
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative cursor-pointer"
            data-cursor="View"
        >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#111]">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />

                {/* Hover Glow */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.1) 0%, transparent 50%)`,
                    }}
                />

                <div className="absolute top-6 left-6 flex gap-2">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] uppercase font-bold tracking-widest border border-white/10">
                        {project.category}
                    </span>
                </div>

                <div className="absolute bottom-6 right-6">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <ArrowUpRight size={20} />
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-between items-start">
                <div className="space-y-1">
                    <h3 className="font-syne text-3xl font-bold tracking-tight">{project.title}</h3>
                    <p className="font-manrope text-sm opacity-40 uppercase tracking-widest">{project.role}</p>
                </div>
                <span className="font-syne text-xl opacity-20">{project.year}</span>
            </div>
        </motion.div>
    );
}
