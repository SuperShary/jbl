"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
    progress: number;
    isComplete: boolean;
}

export default function Loader({ progress, isComplete }: LoaderProps) {
    return (
        <AnimatePresence>
            {!isComplete && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center"
                    style={{ backgroundColor: "var(--deep-void)" }}
                >
                    {/* Logo/Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mb-12"
                    >
                        <h1
                            className="text-3xl md:text-4xl tracking-widest"
                            style={{
                                fontFamily: "var(--font-syne), system-ui, sans-serif",
                                fontWeight: 800,
                                color: "var(--off-white)",
                            }}
                        >
                            ORBIT
                            <span style={{ color: "var(--acid-lime)" }}>.</span>
                        </h1>
                    </motion.div>

                    {/* Progress Counter */}
                    <div className="relative">
                        <motion.span
                            key={Math.floor(progress)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-6xl md:text-8xl font-light tabular-nums"
                            style={{
                                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                                color: "var(--acid-lime)",
                            }}
                        >
                            {Math.floor(progress)}
                            <span
                                className="text-2xl md:text-3xl ml-1"
                                style={{ color: "var(--slate)" }}
                            >
                                %
                            </span>
                        </motion.span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-8 w-48 md:w-64 h-[2px] bg-[#1E2129] rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: "var(--acid-lime)" }}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.1, ease: "linear" }}
                        />
                    </div>

                    {/* Loading Text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-6 text-sm uppercase tracking-[0.3em]"
                        style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            color: "var(--slate)",
                        }}
                    >
                        Loading Experience
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
