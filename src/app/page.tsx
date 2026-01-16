"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import Overlay from "@/components/Overlay";
import Header from "@/components/Header";
import SpecsSection from "@/components/SpecsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";

// Dynamic import to avoid SSR issues with canvas
const ScrollyCanvas = dynamic(() => import("@/components/ScrollyCanvas"), {
  ssr: false,
});

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadProgress = useCallback((progress: number) => {
    setLoadProgress(progress);
  }, []);

  const handleLoadComplete = useCallback(() => {
    // Small delay for smooth transition
    setTimeout(() => {
      setIsLoaded(true);
    }, 300);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main
      className="relative min-h-screen"
      style={{ backgroundColor: "var(--deep-void)" }}
    >
      {/* Loader */}
      <Loader progress={loadProgress} isComplete={isLoaded} />

      {/* Header */}
      {isLoaded && <Header />}

      {/* Main Content */}
      <div className={`relative ${!isLoaded ? "overflow-hidden h-screen" : ""}`}>
        {/* Scrolly Canvas Container */}
        <div className="relative" id="features">
          <ScrollyCanvas
            onLoadProgress={handleLoadProgress}
            onLoadComplete={handleLoadComplete}
          />

          {/* Overlay positioned over the canvas */}
          <Overlay />
        </div>

        {/* Additional Sections */}
        {isLoaded && (
          <>
            <SpecsSection />
            <GallerySection />
            <TestimonialsSection />
          </>
        )}

        {/* Enhanced Footer Section */}
        {isLoaded && (
          <footer
            className="relative z-20 pt-20 pb-8 md:pt-32 md:pb-12"
            style={{ backgroundColor: "var(--deep-void)" }}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
              {/* Newsletter Section */}
              <div
                className="rounded-2xl p-8 md:p-12 mb-16 md:mb-20"
                style={{ backgroundColor: "var(--gunmetal)" }}
              >
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="text-center md:text-left">
                    <h3
                      className="text-2xl md:text-3xl mb-2"
                      style={{
                        fontFamily: "var(--font-syne), system-ui, sans-serif",
                        fontWeight: 700,
                        color: "var(--off-white)",
                      }}
                    >
                      Stay in the Loop
                    </h3>
                    <p
                      className="text-sm md:text-base"
                      style={{
                        fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                        color: "var(--slate)",
                      }}
                    >
                      Get early access, updates, and exclusive offers.
                    </p>
                  </div>
                  <div className="flex w-full md:w-auto gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 md:w-72 px-4 py-3 rounded-lg bg-[#0F1115] border border-[#1E2129] text-sm focus:outline-none focus:border-[#D4F769] transition-colors"
                      style={{
                        fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                        color: "var(--off-white)",
                      }}
                    />
                    <button className="btn-primary whitespace-nowrap">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
                {/* Brand */}
                <div className="col-span-2 md:col-span-1">
                  <h2
                    className="text-2xl tracking-widest mb-4"
                    style={{
                      fontFamily: "var(--font-syne), system-ui, sans-serif",
                      fontWeight: 800,
                      color: "var(--off-white)",
                    }}
                  >
                    ORBIT
                    <span style={{ color: "var(--acid-lime)" }}>.</span>
                  </h2>
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--slate)",
                    }}
                  >
                    Precision-milled acoustics for the discerning listener.
                  </p>
                  {/* Social Icons */}
                  <div className="flex gap-4">
                    {["instagram", "twitter", "discord"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-[#D4F769]/20"
                        style={{ backgroundColor: "var(--gunmetal)" }}
                        aria-label={social}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--off-white)"
                          strokeWidth="2"
                        >
                          {social === "instagram" && (
                            <>
                              <rect x="2" y="2" width="20" height="20" rx="5" />
                              <circle cx="12" cy="12" r="4" />
                              <circle cx="18" cy="6" r="1" fill="var(--off-white)" />
                            </>
                          )}
                          {social === "twitter" && (
                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                          )}
                          {social === "discord" && (
                            <path d="M9 12a2 2 0 1 0 0-1 2 2 0 0 0 0 1zm6 0a2 2 0 1 0 0-1 2 2 0 0 0 0 1zM7.5 7.5c3-1.5 6-1.5 9 0M7.5 16.5c3 1.5 6 1.5 9 0M3 5.5c0-1 .8-1.5 1.5-1.5 4-1 11-1 15 0 .7 0 1.5.5 1.5 1.5v10c0 1-.8 1.5-1.5 1.5-4 1-11 1-15 0-.7 0-1.5-.5-1.5-1.5v-10z" />
                          )}
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Products */}
                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.2em] mb-4"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--off-white)",
                    }}
                  >
                    Products
                  </h4>
                  <ul className="space-y-3">
                    {["ORBIT One", "Accessories", "Compare", "Student Discount"].map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm transition-colors hover:text-[#D4F769]"
                          style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            color: "var(--slate)",
                          }}
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.2em] mb-4"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--off-white)",
                    }}
                  >
                    Support
                  </h4>
                  <ul className="space-y-3">
                    {["FAQ", "Shipping", "Returns", "Warranty", "Contact"].map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm transition-colors hover:text-[#D4F769]"
                          style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            color: "var(--slate)",
                          }}
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.2em] mb-4"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--off-white)",
                    }}
                  >
                    Company
                  </h4>
                  <ul className="space-y-3">
                    {["About", "Careers", "Press", "Sustainability"].map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm transition-colors hover:text-[#D4F769]"
                          style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            color: "var(--slate)",
                          }}
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-[#1E2129] pt-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Copyright */}
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--slate)",
                    }}
                  >
                    © 2026 ORBIT AUDIO. All rights reserved.
                  </p>

                  {/* Legal Links */}
                  <div className="flex gap-6">
                    {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((link) => (
                      <a
                        key={link}
                        href="#"
                        className="text-xs transition-colors hover:text-[#D4F769]"
                        style={{
                          fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                          color: "var(--slate)",
                        }}
                      >
                        {link}
                      </a>
                    ))}
                  </div>

                  {/* Back to Top */}
                  <button
                    onClick={scrollToTop}
                    className="flex items-center gap-2 text-xs uppercase tracking-widest transition-colors hover:text-[#D4F769]"
                    style={{
                      fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                      color: "var(--slate)",
                    }}
                  >
                    Back to top
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M18 15l-6-6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </footer>
        )}
      </div>
    </main>
  );
}
