
"use client";
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const HoverTilt = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 30 }); // Smooth spring
    const mouseY = useSpring(y, { stiffness: 500, damping: 30 });

    function onMouseMove({ clientX, clientY }: React.MouseEvent<HTMLDivElement, MouseEvent>) {
        if (!ref.current) return;
        const box = ref.current.getBoundingClientRect();
        const xPct = (clientX - box.left) / box.width - 0.5;
        const yPct = (clientY - box.top) / box.height - 0.5;
        x.set(xPct);
        y.set(yPct);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [7, -7]); // Subtle tilt
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-7, 7]);

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`relative will-change-transform ${className}`}
        >
            <div
                style={{ transform: "translateZ(20px)" }} // Push content forward for 3D depth
                className="h-full w-full"
            >
                {children}
            </div>
        </motion.div>
    );
};
