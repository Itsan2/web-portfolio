"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [cursorText, setCursorText] = useState("");
    const [isVisible, setIsVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Faster spring for the center dot
    const dotSpringConfig = { damping: 20, stiffness: 400, mass: 0.1 };
    const dotX = useSpring(mouseX, dotSpringConfig);
    const dotY = useSpring(mouseY, dotSpringConfig);

    // Slower, more "fluid" spring for the outer ring
    const ringSpringConfig = { damping: 30, stiffness: 150, mass: 0.5 };
    const ringX = useSpring(mouseX, ringSpringConfig);
    const ringY = useSpring(mouseY, ringSpringConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const hoverData = target.closest("[data-cursor]");

            if (hoverData) {
                setIsHovering(true);
                setCursorText(hoverData.getAttribute("data-cursor") || "");
            } else {
                setIsHovering(false);
                setCursorText("");
            }
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener("mousemove", moveMouse);
        window.addEventListener("mouseover", handleHover);
        window.addEventListener("mouseleave", handleMouseLeave);
        window.addEventListener("mouseenter", handleMouseEnter);

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            window.removeEventListener("mouseover", handleHover);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("mouseenter", handleMouseEnter);
        };
    }, [mouseX, mouseY, isVisible]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 pointer-events-none z-[99999] mix-blend-difference"
                >
                    {/* Main Ring */}
                    <motion.div
                        className={cn(
                            "fixed top-0 left-0 border border-white rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ease-out",
                            isHovering ? "w-24 h-24 bg-white/10 border-white/20" : "w-10 h-10 border-white/40"
                        )}
                        style={{
                            x: ringX,
                            y: ringY,
                            translateX: "-50%",
                            translateY: "-50%",
                            scale: isHovering ? 1.2 : 1,
                        }}
                    >
                        {/* Inner Text Reveal */}
                        <AnimatePresence>
                            {isHovering && cursorText && (
                                <motion.span
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="text-[9px] uppercase font-black text-white tracking-[0.2em] whitespace-nowrap"
                                >
                                    {cursorText}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Center Dot */}
                    <motion.div
                        className={cn(
                            "fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full transition-transform duration-300",
                            isHovering ? "scale-0" : "scale-100"
                        )}
                        style={{
                            x: dotX,
                            y: dotY,
                            translateX: "-50%",
                            translateY: "-50%",
                        }}
                    />

                    {/* Subtle Glow Trail (Optional but adds premium feel) */}
                    {isHovering && (
                        <motion.div
                            className="fixed top-0 left-0 w-32 h-32 bg-white/5 blur-3xl rounded-full"
                            style={{
                                x: ringX,
                                y: ringY,
                                translateX: "-50%",
                                translateY: "-50%",
                            }}
                        />
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
