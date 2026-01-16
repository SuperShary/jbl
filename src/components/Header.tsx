"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Determine if we should show/hide header based on scroll direction
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false); // Hide when scrolling down
            } else {
                setIsVisible(true); // Show when scrolling up
            }

            // Add background when scrolled
            setIsScrolled(currentScrollY > 50);
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    const navLinks = [
        { href: "#features", label: "Features" },
        { href: "#specs", label: "Specs" },
        { href: "#gallery", label: "Gallery" },
    ];

    return (
        <AnimatePresence>
            <motion.header
                initial={{ y: 0 }}
                animate={{ y: isVisible ? 0 : -100 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                        ? "backdrop-blur-xl bg-[#0F1115]/80 border-b border-[#1E2129]/50"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <a
                            href="#"
                            className="flex items-center gap-1 group"
                        >
                            <span
                                className="text-xl md:text-2xl tracking-widest transition-all group-hover:text-glow"
                                style={{
                                    fontFamily: "var(--font-syne), system-ui, sans-serif",
                                    fontWeight: 800,
                                    color: "var(--off-white)",
                                }}
                            >
                                ORBIT
                            </span>
                            <span
                                className="text-xl md:text-2xl transition-transform group-hover:scale-125"
                                style={{
                                    fontFamily: "var(--font-syne), system-ui, sans-serif",
                                    fontWeight: 800,
                                    color: "var(--acid-lime)",
                                }}
                            >
                                .
                            </span>
                        </a>

                        {/* Nav Links - Desktop */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm uppercase tracking-widest transition-colors hover:text-[#D4F769]"
                                    style={{
                                        fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                        color: "var(--slate)",
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        {/* CTA Button */}
                        <button
                            className="px-4 py-2 md:px-6 md:py-3 text-xs md:text-sm uppercase tracking-widest font-medium transition-all hover:shadow-[0_0_30px_rgba(212,247,105,0.4)] hover:-translate-y-0.5"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                backgroundColor: "var(--acid-lime)",
                                color: "#000",
                            }}
                        >
                            Pre-Order
                        </button>
                    </div>
                </div>
            </motion.header>
        </AnimatePresence>
    );
}
