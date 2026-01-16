"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface BeatProps {
    scrollYProgress: ReturnType<typeof useSpring>;
    startRange: number;
    endRange: number;
    children: React.ReactNode;
    position?: "center" | "left" | "right";
}

function Beat({
    scrollYProgress,
    startRange,
    endRange,
    children,
    position = "center",
}: BeatProps) {
    const midPoint = (startRange + endRange) / 2;
    const fadeInEnd = startRange + (midPoint - startRange) * 0.6;
    const fadeOutStart = midPoint + (endRange - midPoint) * 0.4;

    const opacity = useTransform(
        scrollYProgress,
        [startRange, fadeInEnd, fadeOutStart, endRange],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [startRange, fadeInEnd, fadeOutStart, endRange],
        [30, 0, 0, -30]
    );

    const positionClasses = {
        center: "items-center justify-center text-center",
        left: "items-center justify-start text-left pl-8 md:pl-16 lg:pl-24",
        right: "items-center justify-end text-right pr-8 md:pr-16 lg:pr-24",
    };

    return (
        <motion.div
            style={{ opacity, y }}
            className={`absolute inset-0 flex flex-col ${positionClasses[position]} pointer-events-none px-4`}
        >
            {children}
        </motion.div>
    );
}

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <div
            ref={containerRef}
            className="relative inset-0 h-[400vh] pointer-events-none z-10"
        >
            <div className="sticky top-0 h-screen w-full">
                {/* Beat A: Hero (0-20%) */}
                <Beat
                    scrollYProgress={smoothProgress}
                    startRange={0}
                    endRange={0.2}
                    position="center"
                >
                    <div className="max-w-4xl mx-auto">
                        <h1
                            className="heading text-4xl md:text-6xl lg:text-7xl xl:text-8xl mb-6"
                            style={{
                                fontFamily: "var(--font-syne), system-ui, sans-serif",
                                color: "var(--off-white)",
                            }}
                        >
                            FIDELITY YOU
                            <br />
                            <span style={{ color: "var(--acid-lime)" }}>CAN FEEL</span>
                        </h1>
                        <p
                            className="body-text text-base md:text-lg lg:text-xl max-w-xl mx-auto"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                color: "var(--slate)",
                            }}
                        >
                            Precision-milled acoustics in a portable form factor.
                            <br />
                            Studio-grade soundstage, anywhere.
                        </p>
                    </div>
                </Beat>

                {/* Beat B: Feature 1 - Acoustic Architecture (30-50%) */}
                <Beat
                    scrollYProgress={smoothProgress}
                    startRange={0.3}
                    endRange={0.5}
                    position="left"
                >
                    <div className="max-w-md">
                        <div
                            className="mb-4 w-12 h-12 rounded flex items-center justify-center"
                            style={{ backgroundColor: "var(--gunmetal)" }}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acid-lime)"
                                strokeWidth="2"
                            >
                                <path d="M2 12h2m16 0h2M6 12a6 6 0 0 0 12 0M9 12a3 3 0 0 0 6 0" />
                            </svg>
                        </div>
                        <h2
                            className="heading text-2xl md:text-3xl lg:text-4xl mb-4"
                            style={{
                                fontFamily: "var(--font-syne), system-ui, sans-serif",
                                color: "var(--off-white)",
                            }}
                        >
                            ACOUSTIC
                            <br />
                            ARCHITECTURE
                        </h2>
                        <p
                            className="body-text text-base md:text-lg"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                color: "var(--slate)",
                            }}
                        >
                            Dual-driver separation creates a stereo soundstage from a single
                            unit. Experience dimensional audio that fills your space.
                        </p>
                    </div>
                </Beat>

                {/* Beat C: Feature 2 - Material Science (55-75%) */}
                <Beat
                    scrollYProgress={smoothProgress}
                    startRange={0.55}
                    endRange={0.75}
                    position="right"
                >
                    <div className="max-w-md">
                        <div
                            className="mb-4 w-12 h-12 rounded flex items-center justify-center ml-auto"
                            style={{ backgroundColor: "var(--gunmetal)" }}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acid-lime)"
                                strokeWidth="2"
                            >
                                <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
                                <line x1="12" y1="22" x2="12" y2="15.5" />
                                <polyline points="22,8.5 12,15.5 2,8.5" />
                            </svg>
                        </div>
                        <h2
                            className="heading text-2xl md:text-3xl lg:text-4xl mb-4"
                            style={{
                                fontFamily: "var(--font-syne), system-ui, sans-serif",
                                color: "var(--off-white)",
                            }}
                        >
                            MATERIAL
                            <br />
                            SCIENCE
                        </h2>
                        <p
                            className="body-text text-base md:text-lg"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                color: "var(--slate)",
                            }}
                        >
                            Aerospace-grade aluminum casing eliminates resonance and
                            vibration. Every frequency reproduced with surgical precision.
                        </p>
                    </div>
                </Beat>

                {/* Beat D: CTA (80-100%) */}
                <Beat
                    scrollYProgress={smoothProgress}
                    startRange={0.8}
                    endRange={1}
                    position="center"
                >
                    <div className="max-w-2xl mx-auto pointer-events-auto">
                        <div
                            className="mb-4 w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                            style={{ backgroundColor: "var(--gunmetal)" }}
                        >
                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--acid-lime)"
                                strokeWidth="2"
                            >
                                <path d="M18.36 6.64A9 9 0 1 1 5.64 6.64" />
                                <line x1="12" y1="2" x2="12" y2="12" />
                            </svg>
                        </div>
                        <h2
                            className="heading text-2xl md:text-4xl lg:text-5xl mb-4"
                            style={{
                                fontFamily: "var(--font-syne), system-ui, sans-serif",
                                color: "var(--off-white)",
                            }}
                        >
                            INFINITE POWER
                        </h2>
                        <p
                            className="body-text text-base md:text-lg mb-8"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                color: "var(--slate)",
                            }}
                        >
                            30-hour playback with rapid USB-C induction charging.
                            <br />
                            Your soundtrack, uninterrupted.
                        </p>
                        <button className="btn-primary">PRE-ORDER BATCH 01</button>
                    </div>
                </Beat>
            </div>
        </div>
    );
}
