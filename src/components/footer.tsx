"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer id="main-footer" style={{
            display: 'block',
            backgroundColor: '#111827',
            color: '#ffffff',
            padding: '80px 0 40px 0',
            width: '100%',
            minHeight: '300px',
            borderTop: '5px solid #f97316'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

                    <div style={{ flex: '1', minWidth: '300px' }}>
                        <div style={{
                            backgroundColor: '#ffffff',
                            padding: '12px 20px',
                            borderRadius: '10px',
                            display: 'inline-block',
                            marginBottom: '20px',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                        }}>
                            <img
                                src="/images/logo.png"
                                alt="AB Teck Automation"
                                style={{
                                    height: '45px',
                                    width: 'auto',
                                    display: 'block'
                                }}
                            />
                        </div>
                        <p style={{ color: '#9ca3af', lineHeight: '1.6', fontSize: '15px' }}>
                            Leading provider of industrial automation solutions. We specialize in automatic doors, gates, and loading equipment for commercial and industrial use.
                        </p>
                    </div>

                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', borderBottom: '2px solid #f97316', display: 'inline-block', paddingBottom: '5px', marginBottom: '20px' }}>QUICK LINKS</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Link href="/" style={{ color: '#9ca3af', textDecoration: 'none' }}>Home</Link>
                            <Link href="/about" style={{ color: '#9ca3af', textDecoration: 'none' }}>About Us</Link>
                            <Link href="/products" style={{ color: '#9ca3af', textDecoration: 'none' }}>Products</Link>
                            <Link href="/contact" style={{ color: '#9ca3af', textDecoration: 'none' }}>Contact Us</Link>
                        </div>
                    </div>

                    <div style={{ flex: '1', minWidth: '250px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', borderBottom: '2px solid #f97316', display: 'inline-block', paddingBottom: '5px', marginBottom: '20px' }}>CONTACT US</h3>
                        <p style={{ display: 'flex', gap: '10px', color: '#9ca3af', marginBottom: '10px' }}><MapPin size={18} color="#f97316" /> Infront of Pnb Bank, 4/2, Rau - Pithampur Rd, Amrapali Modern Twp, Sonway, Indore, Madhya Pradesh 453331</p>
                        <p style={{ display: 'flex', gap: '10px', color: '#9ca3af', marginBottom: '10px' }}><Phone size={18} color="#f97316" /> +91-95891 72217</p>
                        <p style={{ display: 'flex', gap: '10px', color: '#9ca3af' }}><Mail size={18} color="#f97316" /> sales@abteck.in</p>
                    </div>

                </div>
                <div style={{ marginTop: '50px', borderTop: '1px solid #374151', paddingTop: '20px', textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>
                    &copy; 2026 AB Teck Automation. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
