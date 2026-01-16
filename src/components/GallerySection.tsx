"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface ColorVariant {
    id: string;
    name: string;
    color: string;
    tagline: string;
}

export default function GallerySection() {
    const titleRef = useRef(null);
    const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

    const variants: ColorVariant[] = [
        {
            id: "midnight",
            name: "Midnight Black",
            color: "#0F1115",
            tagline: "Stealth mode activated",
        },
        {
            id: "arctic",
            name: "Arctic Silver",
            color: "#C0C0C0",
            tagline: "Pure and pristine",
        },
        {
            id: "moss",
            name: "Moss Green",
            color: "#8B9A6D",
            tagline: "Nature's frequency",
        },
        {
            id: "sunset",
            name: "Sunset Orange",
            color: "#E85D04",
            tagline: "Bold and fearless",
        },
    ];

    const [selectedVariant, setSelectedVariant] = useState(variants[0]);

    return (
        <section
            id="gallery"
            className="relative py-24 md:py-32 lg:py-40"
            style={{ backgroundColor: "#0A0B0D" }}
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
                        Color Collection
                    </p>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl"
                        style={{
                            fontFamily: "var(--font-syne), system-ui, sans-serif",
                            fontWeight: 800,
                            color: "var(--off-white)",
                        }}
                    >
                        YOUR SOUND,
                        <br />
                        <span style={{ color: "var(--acid-lime)" }}>YOUR STYLE</span>
                    </h2>
                </motion.div>

                {/* Color Preview */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Preview Container */}
                    <div className="flex-1 w-full">
                        <div
                            className="relative aspect-square rounded-2xl overflow-hidden flex items-center justify-center"
                            style={{ backgroundColor: "var(--gunmetal)" }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedVariant.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.1 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="w-48 h-48 md:w-64 md:h-64 rounded-full"
                                    style={{
                                        backgroundColor: selectedVariant.color,
                                        boxShadow: `0 0 100px 20px ${selectedVariant.color}40`,
                                    }}
                                />
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Color Selector */}
                    <div className="flex-1 w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedVariant.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="mb-8"
                            >
                                <h3
                                    className="text-2xl md:text-3xl mb-2"
                                    style={{
                                        fontFamily: "var(--font-syne), system-ui, sans-serif",
                                        fontWeight: 700,
                                        color: "var(--off-white)",
                                    }}
                                >
                                    {selectedVariant.name}
                                </h3>
                                <p
                                    className="text-base md:text-lg"
                                    style={{
                                        fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                        color: "var(--slate)",
                                    }}
                                >
                                    {selectedVariant.tagline}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Color Circles */}
                        <div className="flex gap-4">
                            {variants.map((variant) => (
                                <motion.button
                                    key={variant.id}
                                    onClick={() => setSelectedVariant(variant)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full transition-all ${selectedVariant.id === variant.id
                                            ? "ring-2 ring-[#D4F769] ring-offset-4 ring-offset-[#0A0B0D]"
                                            : ""
                                        }`}
                                    style={{
                                        backgroundColor: variant.color,
                                    }}
                                    aria-label={variant.name}
                                />
                            ))}
                        </div>

                        {/* Price & CTA */}
                        <div className="mt-10">
                            <p
                                className="text-3xl md:text-4xl mb-6"
                                style={{
                                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                    fontWeight: 500,
                                    color: "var(--off-white)",
                                }}
                            >
                                $349
                                <span
                                    className="text-base ml-2"
                                    style={{ color: "var(--slate)" }}
                                >
                                    USD
                                </span>
                            </p>
                            <button className="btn-primary">
                                Pre-Order Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
