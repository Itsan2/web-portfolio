"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="relative z-10 bg-black py-40 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h3 className="font-syne text-xs uppercase tracking-[0.4em] opacity-30">Get in Touch</h3>
                            <h2 className="font-syne text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tighter leading-[0.9]">
                                LET'S CREATE <br />SOMETHING <br /><span className="italic underline decoration-1 underline-offset-[16px]">ICONIC.</span>
                            </h2>
                        </div>

                        <p className="font-manrope text-xl opacity-40 max-w-md leading-relaxed">
                            I'm always open to discussing high-end digital projects, creative collaborations, or design systems.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Available for Freelance</span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <a
                            href="https://itsanfolio.com"
                            target="_blank"
                            className="group flex items-center justify-between p-12 glass rounded-2xl hover:bg-white hover:text-black transition-all duration-500"
                            data-cursor="Chat"
                        >
                            <div className="flex items-center gap-8">
                                <div className="w-16 h-16 bg-white/5 group-hover:bg-black/5 rounded-full flex items-center justify-center transition-colors">
                                    <MessageCircle className="w-8 h-8" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-syne text-2xl font-bold">WhatsApp</h4>
                                    <p className="font-manrope text-xs opacity-40 group-hover:opacity-100 transition-opacity uppercase tracking-widest">itsanfolio.com</p>
                                </div>
                            </div>
                            <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0 transition-all duration-500" />
                        </a>

                        <a
                            href="https://itsanfolio.com"
                            className="group flex items-center justify-between p-12 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all duration-500"
                            data-cursor="Email"
                        >
                            <div className="flex items-center gap-8">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                                    <Mail className="w-8 h-8" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-syne text-2xl font-bold">Email</h4>
                                    <p className="font-manrope text-xs opacity-40 uppercase tracking-widest">itsanfolio.com</p>
                                </div>
                            </div>
                            <ArrowRight className="w-8 h-8 opacity-20" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
