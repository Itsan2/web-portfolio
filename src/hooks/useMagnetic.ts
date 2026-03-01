"use client";

import { useRef, useState, useEffect } from "react";

export function useMagnetic() {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const element = ref.current;
            if (!element) return;

            const { clientX, clientY } = e;
            const { left, top, width, height } = element.getBoundingClientRect();

            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const distanceX = clientX - centerX;
            const distanceY = clientY - centerY;

            // Threshold for attraction
            const threshold = 100;
            const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

            if (distance < threshold) {
                // Move the element 30% towards the mouse
                setPosition({ x: distanceX * 0.3, y: distanceY * 0.3 });
            } else {
                setPosition({ x: 0, y: 0 });
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return { ref, x: position.x, y: position.y };
}
