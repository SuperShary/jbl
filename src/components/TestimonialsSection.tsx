"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface Testimonial {
    id: string;
    quote: string;
    source: string;
    rating: number;
}

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
                <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={i < rating ? "var(--acid-lime)" : "var(--gunmetal)"}
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    const titleRef = useRef(null);
    const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

    const testimonials: Testimonial[] = [
        {
            id: "1",
            quote: "The most immersive portable audio experience we've ever tested. ORBIT redefines what's possible.",
            source: "The Verge",
            rating: 5,
        },
        {
            id: "2",
            quote: "Audiophile-grade sound in a beautifully crafted package. This is the future of personal audio.",
            source: "Wired",
            rating: 5,
        },
        {
            id: "3",
            quote: "Exceptional clarity and bass response. ORBIT delivers studio-quality sound anywhere you go.",
            source: "TechCrunch",
            rating: 5,
        },
        {
            id: "4",
            quote: "A masterclass in acoustic engineering. The attention to detail is remarkable.",
            source: "CNET",
            rating: 5,
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section
            className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
            style={{ backgroundColor: "var(--deep-void)" }}
        >
            {/* Background accent */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(212, 247, 105, 0.05) 0%, transparent 70%)",
                }}
            />

            <div className="relative max-w-5xl mx-auto px-6 md:px-8 lg:px-12">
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
                        Press & Reviews
                    </p>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl"
                        style={{
                            fontFamily: "var(--font-syne), system-ui, sans-serif",
                            fontWeight: 800,
                            color: "var(--off-white)",
                        }}
                    >
                        WHAT THEY&apos;RE
                        <br />
                        <span style={{ color: "var(--acid-lime)" }}>SAYING</span>
                    </h2>
                </motion.div>

                {/* Testimonial Carousel */}
                <div className="relative min-h-[200px] md:min-h-[180px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={testimonials[currentIndex].id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="text-center"
                        >
                            <div className="flex justify-center mb-6">
                                <StarRating rating={testimonials[currentIndex].rating} />
                            </div>
                            <blockquote
                                className="text-xl md:text-2xl lg:text-3xl mb-6 leading-relaxed"
                                style={{
                                    fontFamily: "var(--font-syne), system-ui, sans-serif",
                                    fontWeight: 500,
                                    color: "var(--off-white)",
                                }}
                            >
                                &ldquo;{testimonials[currentIndex].quote}&rdquo;
                            </blockquote>
                            <p
                                className="text-sm uppercase tracking-[0.2em]"
                                style={{
                                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                    color: "var(--slate)",
                                }}
                            >
                                — {testimonials[currentIndex].source}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dots Navigation */}
                <div className="flex justify-center gap-3 mt-10">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                    ? "w-8"
                                    : ""
                                }`}
                            style={{
                                backgroundColor:
                                    index === currentIndex
                                        ? "var(--acid-lime)"
                                        : "var(--gunmetal)",
                            }}
                            aria-label={`View testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
