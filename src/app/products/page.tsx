"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const productCategories = [
    {
        slug: "door-automation",
        title: "Door Automation",
        description: "Automatic sliding, swing, and hermetic doors for commercial and healthcare facilities.",
        image: "/images/hero_door_automation.png",
        products: ["Sliding Doors", "Swing Doors", "Hermetic Doors", "Revolving Doors"],
    },
    {
        slug: "gate-automation",
        title: "Gate Automation",
        description: "Robust automatic gates for residential, commercial, and industrial security.",
        image: "/images/hero_gate_automation.png",
        products: ["Sliding Gates", "Swing Gates", "Folding Gates", "Retractable Gates"],
    },
    {
        slug: "industrial-doors",
        title: "Industrial Doors",
        description: "High-performance sectional, high-speed, and cold storage doors.",
        image: "/images/hero_loading_dock.png",
        products: ["Sectional Doors", "High-Speed Doors", "Zipper Doors", "Cold Storage Doors"],
    },
    {
        slug: "barrier-turnstile",
        title: "Barrier & Turnstile",
        description: "Secure entry management with boom barriers, turnstiles, and bollards.",
        image: "/images/hero_gate_automation.png",
        products: ["Boom Barriers", "Rising Bollards", "Turnstiles", "Flap Barriers"],
    },
    {
        slug: "loading-equipment",
        title: "Loading Equipment",
        description: "Optimize your logistics operations with professional loading dock solutions.",
        image: "/images/hero_loading_dock.png",
        products: ["Dock Levelers", "Inflatable Shelters", "Dock Seals", "Loading Ramps"],
    },
    {
        slug: "interlocking-pass-box",
        title: "Interlocking & Pass Box",
        description: "Contamination control for clean rooms and pharmaceutical labs.",
        image: "/images/hero_door_automation.png",
        products: ["Multi-door Interlocks", "Static Pass Box", "Dynamic Pass Box", "Air Showers"],
    },
    {
        slug: "hygiene-products",
        title: "Hygiene Products",
        description: "Professional environment control with air curtains and insect trappers.",
        image: "/images/about-hero.png",
        products: ["Air Curtains", "Insect Killers", "PVC Strip Curtains", "Hygiene Stations"],
    },
    {
        slug: "accessories",
        title: "Accessories & Parts",
        description: "Complete range of sensors, remotes, safety devices, and spare parts.",
        image: "/images/contact-hero.png",
        products: ["Safety Sensors", "Biometric Locks", "EM locks", "Gate Hardware"],
    },
];

export default function ProductsPage() {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
            {/* Page Header */}
            <section style={{ backgroundColor: '#003366', color: '#ffffff', padding: '60px 0' }}>
                <div className="container mx-auto px-4">
                    <div style={{ maxWidth: '800px' }}>
                        <h1 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '20px' }}>Our Full Catalog</h1>
                        <div style={{ width: '80px', height: '4px', backgroundColor: '#f97316' }}></div>
                        <p style={{ fontSize: '20px', color: '#e5e7eb', marginTop: '24px' }}>
                            Comprehensive automation solutions engineered for reliability, safety, and performance across all industries.
                        </p>
                    </div>
                </div>
            </section>

            {/* Grid */}
            <section style={{ padding: '80px 0' }}>
                <div className="container mx-auto px-4">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                            gap: '40px'
                        }}
                    >
                        {productCategories.map((category) => (
                            <div
                                key={category.slug}
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                    border: '1px solid #eeeeee',
                                    overflow: 'hidden'
                                }}
                            >
                                <div style={{ position: 'relative', height: '240px' }}>
                                    <img
                                        src={category.image}
                                        alt={category.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        padding: '20px',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
                                    }}>
                                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>{category.title}</h3>
                                    </div>
                                </div>

                                <div style={{ padding: '24px' }}>
                                    <p style={{ color: '#4b5563', marginBottom: '24px', lineHeight: '1.6' }}>{category.description}</p>

                                    <div style={{ marginBottom: '24px' }}>
                                        <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#111827', marginBottom: '12px', textTransform: 'uppercase' }}>
                                            Key Products:
                                        </h4>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                            {category.products.slice(0, 4).map((product, idx) => (
                                                <li key={idx} style={{
                                                    fontSize: '14px',
                                                    color: '#6b7280',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    marginBottom: '8px'
                                                }}>
                                                    <span style={{ width: '6px', height: '6px', backgroundColor: '#f97316', borderRadius: '50%' }}></span>
                                                    {product}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link
                                        href={`/products/${category.slug}`}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            color: '#003366',
                                            fontWeight: '700',
                                            textDecoration: 'none',
                                            fontSize: '15px'
                                        }}
                                    >
                                        View Range Details <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section style={{ backgroundColor: '#f3f4f6', padding: '80px 0' }}>
                <div className="container mx-auto px-4 text-center">
                    <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#003366', marginBottom: '16px' }}>Need a Catalog Copy?</h2>
                    <p style={{ color: '#4b5563', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
                        Connect with our sales team to receive the full technical data sheets for our entire automation range.
                    </p>
                    <Link
                        href="/contact"
                        style={{
                            display: 'inline-block',
                            backgroundColor: '#f97316',
                            color: '#ffffff',
                            padding: '16px 40px',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}
                    >
                        Talk to a Professional
                    </Link>
                </div>
            </section>
        </div>
    );
}
