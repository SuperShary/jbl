"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SpecItemProps {
    label: string;
    value: string;
    unit?: string;
    delay: number;
}

function SpecItem({ label, value, unit, delay }: SpecItemProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
            className="text-center p-6 md:p-8 rounded-lg"
            style={{ backgroundColor: "var(--gunmetal)" }}
        >
            <p
                className="text-xs uppercase tracking-[0.2em] mb-4"
                style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    color: "var(--slate)",
                }}
            >
                {label}
            </p>
            <p
                className="text-3xl md:text-4xl lg:text-5xl font-light"
                style={{
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    color: "var(--off-white)",
                }}
            >
                {value}
                {unit && (
                    <span
                        className="text-lg md:text-xl ml-1"
                        style={{ color: "var(--acid-lime)" }}
                    >
                        {unit}
                    </span>
                )}
            </p>
        </motion.div>
    );
}

export default function SpecsSection() {
    const titleRef = useRef(null);
    const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

    const specs = [
        { label: "Frequency Range", value: "20-20k", unit: "Hz" },
        { label: "Battery Life", value: "30", unit: "hrs" },
        { label: "Driver Size", value: "50", unit: "mm" },
        { label: "Weight", value: "680", unit: "g" },
        { label: "Bluetooth", value: "5.3", unit: "" },
        { label: "Impedance", value: "32", unit: "Ω" },
        { label: "Charging", value: "USB-C", unit: "" },
        { label: "SNR", value: "110", unit: "dB" },
    ];

    return (
        <section
            id="specs"
            className="relative py-24 md:py-32 lg:py-40"
            style={{ backgroundColor: "var(--deep-void)" }}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                {/* Section Header */}
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16 md:mb-20"
                >
                    <p
                        className="text-xs uppercase tracking-[0.3em] mb-4"
                        style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            color: "var(--acid-lime)",
                        }}
                    >
                        Technical Specifications
                    </p>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl"
                        style={{
                            fontFamily: "var(--font-syne), system-ui, sans-serif",
                            fontWeight: 800,
                            color: "var(--off-white)",
                        }}
                    >
                        ENGINEERED FOR
                        <br />
                        <span style={{ color: "var(--acid-lime)" }}>PERFECTION</span>
                    </h2>
                </motion.div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {specs.map((spec, index) => (
                        <SpecItem
                            key={spec.label}
                            label={spec.label}
                            value={spec.value}
                            unit={spec.unit}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
