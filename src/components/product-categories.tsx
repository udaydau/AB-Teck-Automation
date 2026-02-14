"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        title: "Door Automation",
        description: "Auto Frameless, Frame, Hermetic, and Swing door systems.",
        image: "/images/hero_door_automation.png",
        href: "/products/door-automation",
    },
    {
        title: "Gate Automation",
        description: "Sliding, Folding, Swing, and Retractable gate solutions.",
        image: "/images/hero_gate_automation.png",
        href: "/products/gate-automation",
    },
    {
        title: "Industrial Doors",
        description: "Sectional, High-Speed, Zipper, and Cold Storage doors.",
        image: "/images/hero_loading_dock.png",
        href: "/products/industrial-doors",
    },
    {
        title: "Barrier & Turnstile",
        description: "Rising Bollards, Boom Barriers, and Turnstiles.",
        image: "/images/hero_gate_automation.png",
        href: "/products/barrier-turnstile",
    },
    {
        title: "Loading Equipment",
        description: "Dock levelers, Shelters, and Ramps for total efficiency.",
        image: "/images/hero_loading_dock.png",
        href: "/products/loading-equipment",
    },
    {
        title: "Interlocking & Pass Box",
        description: "Clean room interlocking and Static/Dynamic pass boxes.",
        image: "/images/hero_door_automation.png",
        href: "/products/interlocking-pass-box",
    },
    {
        title: "Hygiene Products",
        description: "Air Curtains, PVC Curtains, and Insect Killers.",
        image: "/images/about-hero.png",
        href: "/products/hygiene-products",
    },
    {
        title: "Accessories",
        description: "Biometrics, Locks, Sensors, and Gate Hardware.",
        image: "/images/contact-hero.png",
        href: "/products/accessories",
    },
];

export function ProductCategories() {
    return (
        <section style={{ backgroundColor: '#ffffff', padding: '80px 0' }}>
            <div className="container mx-auto px-4">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
                    <div>
                        <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#003366', marginBottom: '12px' }}>
                            Our Products Catalog
                        </h2>
                        <div style={{ width: '60px', height: '4px', backgroundColor: '#f97316', marginBottom: '16px' }}></div>
                        <p style={{ color: '#4b5563', maxWidth: '600px', fontSize: '18px' }}>
                            Explore our comprehensive industrial catalog with over 40 automation solutions.
                        </p>
                    </div>
                    <Link
                        href="/products"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#003366',
                            fontWeight: '700',
                            textDecoration: 'none',
                            fontSize: '16px'
                        }}
                    >
                        View Full Range <ArrowRight size={20} color="#f97316" />
                    </Link>
                </div>

                {/* Explicit Grid Layout */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '24px'
                    }}
                >
                    {categories.map((category, index) => (
                        <Link
                            key={index}
                            href={category.href}
                            style={{
                                display: 'block',
                                backgroundColor: '#ffffff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                textDecoration: 'none',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.02)';
                            }}
                        >
                            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ padding: '20px' }}>
                                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#003366', marginBottom: '8px' }}>
                                    {category.title}
                                </h3>
                                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>
                                    {category.description}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f97316', fontWeight: '600', fontSize: '13px' }}>
                                    View Products <ArrowRight size={14} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
