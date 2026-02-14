"use client";

import { ShieldCheck, Clock, Settings, Users } from "lucide-react";

const features = [
    {
        icon: ShieldCheck,
        title: "Safety First",
        description: "Advanced safety sensors and fail-safe mechanisms ensure user protection at all times.",
    },
    {
        icon: Settings,
        title: "Superior Technology",
        description: "Cutting-edge automation technology for smooth, reliable operation and long-lasting performance.",
    },
    {
        icon: Clock,
        title: "24/7 Support",
        description: "Round-the-clock customer support and maintenance services to keep your systems running.",
    },
    {
        icon: Users,
        title: "Expert Team",
        description: "Experienced professionals dedicated to quality installation, maintenance, and technical service.",
    },
];

export function Features() {
    return (
        <section style={{ backgroundColor: '#ffffff', padding: '80px 0' }}>
            <div className="container mx-auto px-4">
                <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#003366', marginBottom: '16px' }}>
                        Why Choose AB Teck?
                    </h2>
                    <div style={{ width: '60px', height: '4px', backgroundColor: '#f97316', margin: '0 auto 16px' }}></div>
                    <p style={{ color: '#6b7280', fontSize: '18px' }}>
                        We deliver quality, reliability, and exceptional service in every automation project we undertake.
                    </p>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '24px'
                    }}
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                style={{
                                    backgroundColor: '#f9fafb',
                                    padding: '40px 30px',
                                    borderRadius: '12px',
                                    textAlign: 'center',
                                    border: '1px solid #e5e7eb',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    backgroundColor: 'white',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 24px',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                    border: '2px solid #f97316'
                                }}>
                                    <Icon style={{ color: '#f97316' }} size={32} />
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#003366', marginBottom: '16px' }}>
                                    {feature.title}
                                </h3>
                                <p style={{ color: '#6b7280', fontSize: '15px', lineHeight: '1.6' }}>
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
