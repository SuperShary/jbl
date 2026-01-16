"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const FRAME_COUNT = 80;
const FRAME_PATH = "/sequence/ezgif-frame-";

interface ScrollyCanvasProps {
    onLoadProgress: (progress: number) => void;
    onLoadComplete: () => void;
}

export default function ScrollyCanvas({
    onLoadProgress,
    onLoadComplete,
}: ScrollyCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Framer Motion scroll hooks
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Spring physics for buttery smooth scrubbing
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // Map scroll progress to frame index
    const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Preload all images
    useEffect(() => {
        const loadImages = async () => {
            const loadPromises: Promise<HTMLImageElement>[] = [];
            let loadedCount = 0;

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const frameNumber = i.toString().padStart(3, "0");
                const src = `${FRAME_PATH}${frameNumber}.jpg`;

                const promise = new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.onload = () => {
                        loadedCount++;
                        onLoadProgress((loadedCount / FRAME_COUNT) * 100);
                        resolve(img);
                    };
                    img.onerror = reject;
                    img.src = src;
                });

                loadPromises.push(promise);
            }

            try {
                const images = await Promise.all(loadPromises);
                imagesRef.current = images;
                setIsLoaded(true);
                onLoadComplete();
            } catch (error) {
                console.error("Failed to load images:", error);
            }
        };

        loadImages();
    }, [onLoadProgress, onLoadComplete]);

    // Draw frame with object-fit: contain logic
    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const images = imagesRef.current;

        if (!canvas || !ctx || !images.length) return;

        const frameIdx = Math.max(0, Math.min(Math.round(index), FRAME_COUNT - 1));
        const img = images[frameIdx];

        if (!img) return;

        // Set canvas size to match viewport
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        // Clear canvas with background color
        ctx.fillStyle = "#0F1115";
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Calculate object-fit: contain dimensions
        const imgAspect = img.width / img.height;
        const canvasAspect = rect.width / rect.height;

        let drawWidth: number;
        let drawHeight: number;
        let drawX: number;
        let drawY: number;

        if (imgAspect > canvasAspect) {
            // Image is wider - fit to width
            drawWidth = rect.width;
            drawHeight = rect.width / imgAspect;
            drawX = 0;
            drawY = (rect.height - drawHeight) / 2;
        } else {
            // Image is taller - fit to height
            drawHeight = rect.height;
            drawWidth = rect.height * imgAspect;
            drawX = (rect.width - drawWidth) / 2;
            drawY = 0;
        }

        // Draw the image
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }, []);

    // Animation frame loop
    useEffect(() => {
        if (!isLoaded) return;

        let animationId: number;

        const animate = () => {
            drawFrame(frameIndex.get());
            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        return () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        };
    }, [isLoaded, frameIndex, drawFrame]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) {
                drawFrame(frameIndex.get());
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, frameIndex, drawFrame]);

    return (
        <div ref={containerRef} className="relative h-[400vh]">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                    style={{
                        backgroundColor: "#0F1115",
                    }}
                />
                {/* Vignette overlay for smooth edge blending */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: `
                            radial-gradient(
                                ellipse 80% 70% at 50% 50%,
                                transparent 30%,
                                rgba(15, 17, 21, 0.3) 55%,
                                rgba(15, 17, 21, 0.7) 70%,
                                rgba(15, 17, 21, 0.95) 85%,
                                #0F1115 100%
                            )
                        `,
                    }}
                />
                {/* Additional edge feathering for smoother blend */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        boxShadow: `
                            inset 0 0 100px 40px #0F1115,
                            inset 0 0 200px 80px rgba(15, 17, 21, 0.5)
                        `,
                    }}
                />
            </div>
        </div>
    );
}
