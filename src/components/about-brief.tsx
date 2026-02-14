"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutBrief() {
    return (
        <section style={{ backgroundColor: '#f9fafb', padding: '80px 0' }}>
            <div className="container mx-auto px-4">
                <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#003366', marginBottom: '24px' }}>
                        About <span style={{ color: '#f97316' }}>AB Teck Automation</span>
                    </h2>
                    <div style={{ width: '80px', height: '4px', backgroundColor: '#f97316', margin: '0 auto 32px' }}></div>

                    <p style={{ fontSize: '20px', color: '#4b5563', lineHeight: '1.8', marginBottom: '24px' }}>
                        We are a pioneer in high-performance doors and automation systems for home and industry.
                        AB Teck Automation specializes in providing world-class entrance automation solutions including
                        automatic doors, gates, industrial sectional doors, and loading equipment.
                    </p>

                    <p style={{ fontSize: '18px', color: '#6b7280', lineHeight: '1.7', marginBottom: '40px' }}>
                        With years of expertise in the industry, we bring you safe, reliable, and aesthetically pleasing
                        automation solutions that redefine convenience and security. Our commitment to quality and innovation
                        makes us a trusted partner for commercial and industrial projects across the region.
                    </p>

                    <Link
                        href="/about"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            backgroundColor: '#003366',
                            color: '#ffffff',
                            padding: '12px 32px',
                            borderRadius: '4px',
                            fontWeight: '700',
                            textDecoration: 'none',
                            transition: 'background-color 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#002244'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#003366'}
                    >
                        Learn More About Us
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
