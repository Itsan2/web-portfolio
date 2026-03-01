"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PreloaderProps {
    onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState("Initializing...");
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        const chapters = [
            { threshold: 20, text: "Loading Frames" },
            { threshold: 50, text: "Preparing Motion" },
            { threshold: 80, text: "Optimizing Canvas" },
            { threshold: 100, text: "Ready" },
        ];

        let currentProgress = 0;
        const interval = setInterval(() => {
            currentProgress += Math.random() * 5;
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    setIsDone(true);
                    setTimeout(onComplete, 1000);
                }, 500);
            }
            setProgress(Math.floor(currentProgress));

            const chapter = chapters.find((c) => currentProgress <= c.threshold);
            if (chapter) setLoadingText(chapter.text);
        }, 100);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!isDone && (
                <motion.div
                    initial={{ clipPath: "inset(0 0 0 0)" }}
                    exit={{ clipPath: "inset(100% 0 0 0)" }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center text-white"
                >
                    <div className="absolute top-10 left-10 overflow-hidden">
                        <motion.h2
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            className="font-syne text-xl font-bold uppercase tracking-widest"
                        >
                            Itsan2
                        </motion.h2>
                    </div>

                    <div className="absolute top-10 right-10 overflow-hidden">
                        <motion.h2
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            className="font-manrope text-sm font-light uppercase tracking-[0.2em] opacity-50"
                        >
                            Web Developer
                        </motion.h2>
                    </div>

                    <div className="w-64 space-y-4">
                        <div className="flex justify-between items-end font-syne">
                            <span className="text-xs uppercase tracking-tighter opacity-50">
                                {loadingText}
                            </span>
                            <span className="text-4xl font-bold tracking-tighter">
                                {progress}%
                            </span>
                        </div>
                        <div className="h-[1px] w-full bg-white/10 overflow-hidden">
                            <motion.div
                                className="h-full bg-white"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.1 }}
                            />
                        </div>
                    </div>

                    <div className="absolute bottom-10 left-10 flex gap-4 items-end">
                        <div className="w-10 h-10 border border-white/20 flex items-center justify-center rounded-full">
                            <span className="text-[10px] font-syne">
                                {Math.floor(progress * 1.2)}
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[8px] uppercase tracking-widest opacity-30">Frame Sync</span>
                            <span className="text-[10px] uppercase font-bold tracking-widest">Active Sequence</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
