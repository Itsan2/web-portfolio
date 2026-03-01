"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

interface SequenceScrollProps {
    frameCount: number;
    basePath: string;
    extension: string;
}

export default function SequenceScroll({ frameCount, basePath, extension }: SequenceScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const preloadImages = async () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const frameNum = i.toString().padStart(3, '0');
                img.src = `${basePath}${frameNum}${extension}`;

                // Handle error by using a fallback or skipping
                img.onerror = () => {
                    console.warn(`Failed to load frame ${i}`);
                    // If it's the first frame and it fails, use a placeholder
                    if (i === 1) img.src = "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop";
                };

                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === frameCount) {
                        setIsLoading(false);
                    }
                };
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        preloadImages();
    }, [frameCount, basePath, extension]);

    // Frame Interpolation
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        const render = () => {
            const canvas = canvasRef.current;
            const context = canvas?.getContext("2d");
            if (!canvas || !context || images.length === 0) return;

            const currentIndex = Math.floor(frameIndex.get());
            const img = images[currentIndex] || images[0];

            if (img.complete) {
                // Handle Cover Scaling
                const canvasAspect = canvas.width / canvas.height;
                const imgAspect = img.width / img.height;
                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasAspect > imgAspect) {
                    drawWidth = canvas.width;
                    drawHeight = canvas.width / imgAspect;
                    offsetX = 0;
                    offsetY = -(drawHeight - canvas.height) / 2;
                } else {
                    drawWidth = canvas.height * imgAspect;
                    drawHeight = canvas.height;
                    offsetX = -(drawWidth - canvas.width) / 2;
                    offsetY = 0;
                }

                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }
        };

        // Subscribing to motion value for high-performance rendering
        const unsubscribe = frameIndex.on("change", render);

        // Initial render
        render();

        // Handle Resize
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth * window.devicePixelRatio;
                canvasRef.current.height = window.innerHeight * window.devicePixelRatio;
                render();
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [images, frameIndex]);

    // Text Overlays
    const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.2], [0, 1, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0, 0.1, 0.2], [50, 0, -50]);

    const text2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
    const text2X = useTransform(scrollYProgress, [0.25, 0.35, 0.55], [-100, 0, 100]);

    const text3Opacity = useTransform(scrollYProgress, [0.6, 0.7, 0.8, 0.9], [0, 1, 1, 0]);
    const text3Scale = useTransform(scrollYProgress, [0.6, 0.7, 0.9], [0.8, 1, 1.2]);

    return (
        <section ref={containerRef} className="relative h-[500vh] w-full bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="h-full w-full object-cover"
                    style={{ width: "100%", height: "100%" }}
                />

                {/* Overlays */}
                <div className="absolute inset-0 flex items-center justify-center p-12 pointer-events-none">
                    <motion.div style={{ opacity: text1Opacity, y: text1Y }} className="text-center space-y-4">
                        <h1 className="font-syne text-display tracking-tightest">
                            My Name is <span className="text-white italic">Itsan2</span>
                        </h1>
                        <p className="font-manrope text-xl opacity-50 uppercase tracking-[0.4em]">Web Developer / Indonesia</p>
                    </motion.div>

                    <motion.div style={{ opacity: text2Opacity, x: text2X }} className="absolute left-20 max-w-xl">
                        <h2 className="font-syne text-5xl font-bold tracking-tight leading-[0.9]">
                            CRAFTING DIGITAL <br />EXPERIENCES THAT <br /><span className="italic">PUSH LIMITS.</span>
                        </h2>
                        <p className="mt-8 font-manrope text-lg opacity-40 leading-relaxed">
                            I specialize in high-performance web engineering, merging creative design with technical precision to build award-winning interfaces.
                        </p>
                    </motion.div>

                    <motion.div style={{ opacity: text3Opacity, scale: text3Scale }} className="absolute right-20 text-right">
                        <h2 className="font-syne text-8xl font-black uppercase tracking-tighter leading-none">
                            ZERO JANK.<br />HIGH ART.
                        </h2>
                        <div className="mt-4 h-1 w-full bg-white ml-auto origin-right" />
                    </motion.div>
                </div>

                {/* Scroll Progress Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
                    <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 w-full bg-white origin-top"
                            style={{ height: "100%", scaleY: scrollYProgress }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
