"use client";

import { Target, Award, Users, TrendingUp, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const values = [
    {
        icon: Target,
        title: "Our Mission",
        description: "To deliver world-class automation solutions that enhance safety, efficiency, and convenience for our clients worldwide.",
    },
    {
        icon: Award,
        title: "Quality Commitment",
        description: "We adhere to international standards and certifications, ensuring every product meets the highest quality benchmarks.",
    },
    {
        icon: Users,
        title: "Customer Focus",
        description: "Our clients are at the heart of everything we do. We provide personalized solutions and dedicated support.",
    },
    {
        icon: TrendingUp,
        title: "Innovation",
        description: "Continuously evolving with the latest technology to provide cutting-edge automation systems.",
    },
];

export default function AboutPage() {
    const containerStyle: React.CSSProperties = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        width: '100%',
        boxSizing: 'border-box'
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* Premium Hero with Background Image */}
            <section style={{
                position: 'relative',
                height: '450px',
                display: 'flex',
                alignItems: 'center',
                backgroundImage: 'url("/images/about-hero.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#ffffff',
                overflow: 'hidden'
            }}>
                {/* Deep Overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, rgba(0,51,102,0.9) 0%, rgba(0,51,102,0.6) 100%)',
                    zIndex: 1
                }}></div>

                <div style={{ ...containerStyle, position: 'relative', zIndex: 2 }}>
                    <div style={{ maxWidth: '700px' }}>
                        <span style={{
                            backgroundColor: '#f97316',
                            color: '#ffffff',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>Established Excellence</span>
                        <h1 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '20px', marginTop: '16px', lineHeight: '1.1' }}>
                            Pioneering <span style={{ color: '#f97316' }}>Automation</span> Technology
                        </h1>
                        <p style={{ fontSize: '20px', color: '#f3f4f6', lineHeight: '1.6' }}>
                            AB Teck Automation is a global leader in intelligent entry systems and industrial automation, delivering safety and efficiency since inception.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content: Well Aligned */}
            <section style={{ padding: '100px 0' }}>
                <div style={containerStyle}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>

                        {/* Text Side */}
                        <div>
                            <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#003366', marginBottom: '30px' }}>Building the Future of Smart Spaces</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#4b5563', fontSize: '18px', lineHeight: '1.8' }}>
                                <p>
                                    AB Teck Automation Pvt Ltd is a premier provider of industrial and commercial automation solutions.
                                    We specialize in the engineering, installation, and maintenance of high-performance automatic entry systems.
                                </p>
                                <p>
                                    Our expertise spans across <strong>automatic doors, gate systems, industrial shutters, and access control</strong>.
                                    We serve a diverse global clientele including Fortune 500 companies, healthcare institutions, and luxury residential complexes.
                                </p>
                                <ul style={{ listStyle: 'none', padding: 0, marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {['Certified Engineering Team', 'ISO 9001:2015 Standards', '24/7 Global Support', 'Energy Efficient Solutions'].map((item) => (
                                        <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#003366', fontWeight: 'bold' }}>
                                            <CheckCircle2 size={20} color="#f97316" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Visual Side: Quality Stats */}
                        <div style={{
                            backgroundColor: '#f8fafc',
                            padding: '50px',
                            borderRadius: '24px',
                            border: '1px solid #e2e8f0',
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '30px'
                        }}>
                            {[
                                { label: 'Happy Clients', value: '500+' },
                                { label: 'Projects Done', value: '1.2K' },
                                { label: 'Years Experience', value: '15+' },
                                { label: 'Support Offices', value: '12' }
                            ].map((stat) => (
                                <div key={stat.label} style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '32px', fontWeight: '900', color: '#f97316' }}>{stat.value}</div>
                                    <div style={{ fontSize: '14px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* Values Grid: Modern Cards */}
            <section style={{ backgroundColor: '#003366', padding: '100px 0' }}>
                <div style={containerStyle}>
                    <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                        <h2 style={{ fontSize: '40px', fontWeight: '800', color: '#ffffff', marginBottom: '16px' }}>Our Core Pillars</h2>
                        <div style={{ width: '80px', height: '4px', backgroundColor: '#f97316', margin: '0 auto' }}></div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '30px'
                    }}>
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div key={index} style={{
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    padding: '40px 30px',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    transition: 'all 0.3s ease',
                                }}>
                                    <div style={{
                                        width: '72px',
                                        height: '72px',
                                        backgroundColor: 'rgba(249,115,22,0.1)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 24px',
                                        color: '#f97316'
                                    }}>
                                        <Icon size={36} />
                                    </div>
                                    <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#ffffff', marginBottom: '15px' }}>{value.title}</h3>
                                    <p style={{ color: '#cbd5e1', fontSize: '16px', lineHeight: '1.6' }}>
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA: Final Impression */}
            <section style={{ padding: '120px 0', textAlign: 'center', backgroundColor: '#ffffff' }}>
                <div style={containerStyle}>
                    <h2 style={{ fontSize: '42px', fontWeight: '900', color: '#003366', marginBottom: '24px' }}>Let's Transform Your Entrance</h2>
                    <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '45px', maxWidth: '750px', margin: '0 auto 45px' }}>
                        Join hundreds of businesses that trust AB Teck for industry-leading automation results.
                    </p>
                    <Link href="/contact" style={{
                        display: 'inline-block',
                        backgroundColor: '#003366',
                        color: '#ffffff',
                        padding: '18px 50px',
                        borderRadius: '50px',
                        fontWeight: '800',
                        textDecoration: 'none',
                        fontSize: '18px',
                        boxShadow: '0 10px 25px rgba(0,51,102,0.2)'
                    }}>
                        Download Profile
                    </Link>
                    <Link href="/contact" style={{
                        display: 'inline-block',
                        backgroundColor: '#f97316',
                        color: '#ffffff',
                        padding: '18px 50px',
                        borderRadius: '50px',
                        fontWeight: '800',
                        textDecoration: 'none',
                        fontSize: '18px',
                        marginLeft: '20px',
                        boxShadow: '0 10px 25px rgba(249,115,22,0.2)'
                    }}>
                        Talk to an Expert
                    </Link>
                </div>
            </section>
        </div>
    );
}
