"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
    {
        id: 1,
        image: "/images/hero_door_automation.png",
        title: "Dynamic Door Automation",
        subtitle: "Precision-engineered sliding & swing door systems for high-traffic environments.",
        accent: "#f97316"
    },
    {
        id: 2,
        image: "/images/hero_gate_automation.png",
        title: "Industrial Gate Systems",
        subtitle: "Heavy-duty perimeter security with high-speed automated gate technology.",
        accent: "#f97316"
    },
    {
        id: 3,
        image: "/images/hero_loading_dock.png",
        title: "Loading Bay Efficiency",
        subtitle: "Integrated dock levelers and shelters designed for maximum logistical throughput.",
        accent: "#f97316"
    },
];

export function Hero() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const goToPrevious = () => {
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToNext = () => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <section style={{
            position: 'relative',
            width: '100%',
            height: '700px',
            overflow: 'hidden',
            backgroundColor: '#000000',
            fontFamily: 'Inter, system-ui, sans-serif'
        }}>
            {/* Background Image with Cross-Fade */}
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={current}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.5 }
                    }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                    }}
                >
                    <img
                        src={slides[current].image}
                        alt={slides[current].title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />

                    {/* Advanced Gradient Overlays */}
                    {/* 1. Dark side mask for text readability */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 70%)',
                        zIndex: 2
                    }} />

                    {/* 2. Bottom vignette for depth */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)',
                        zIndex: 2
                    }} />
                </motion.div>
            </AnimatePresence>

            {/* Content Container */}
            <div className="container mx-auto px-4 h-full relative" style={{ display: 'flex', alignItems: 'center', zIndex: 10 }}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        style={{
                            maxWidth: '750px',
                            color: '#ffffff',
                            padding: '40px',
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            borderRadius: '24px',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                backgroundColor: 'rgba(249, 115, 22, 0.2)',
                                padding: '8px 16px',
                                borderRadius: '100px',
                                border: '1px solid rgba(249, 115, 22, 0.3)',
                                color: '#f97316',
                                fontSize: '14px',
                                fontWeight: '800',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                marginBottom: '24px'
                            }}
                        >
                            <div style={{ width: '8px', height: '8px', backgroundColor: '#f97316', borderRadius: '50%' }} />
                            Premium Automation
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            style={{
                                fontSize: '64px',
                                fontWeight: '900',
                                lineHeight: '1.1',
                                marginBottom: '24px',
                                letterSpacing: '-1px'
                            }}
                        >
                            {slides[current].title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            style={{
                                fontSize: '22px',
                                marginBottom: '40px',
                                color: '#e2e8f0',
                                lineHeight: '1.6',
                                maxWidth: '550px'
                            }}
                        >
                            {slides[current].subtitle}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        >
                            <Link
                                href="/products"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    backgroundColor: '#f97316',
                                    color: '#ffffff',
                                    padding: '20px 48px',
                                    borderRadius: '12px',
                                    fontWeight: '900',
                                    fontSize: '18px',
                                    textDecoration: 'none',
                                    boxShadow: '0 10px 30px rgba(249, 115, 22, 0.3)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(249, 115, 22, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(249, 115, 22, 0.3)';
                                }}
                            >
                                EXPLORE RANGE <ArrowRight size={22} />
                            </Link>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Glass Buttons */}
            <div style={{ position: 'absolute', bottom: '50px', right: '50px', display: 'flex', gap: '15px', zIndex: 30 }}>
                <button
                    onClick={goToPrevious}
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        width: '60px',
                        height: '60px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: '#ffffff',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                >
                    <ChevronLeft size={30} />
                </button>
                <button
                    onClick={goToNext}
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        width: '60px',
                        height: '60px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: '#ffffff',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                >
                    <ChevronRight size={30} />
                </button>
            </div>

            {/* Visual Indicator Dots */}
            <div style={{ position: 'absolute', bottom: '74px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', zIndex: 30 }}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        style={{
                            width: current === index ? '40px' : '10px',
                            height: '10px',
                            borderRadius: '5px',
                            border: 'none',
                            backgroundColor: current === index ? '#f97316' : 'rgba(255,255,255,0.3)',
                            transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                            cursor: 'pointer'
                        }}
                    />
                ))}
            </div>
        </section>
    );
}
