"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, Clock, Settings, Phone, Tag } from "lucide-react";

const productData: Record<string, any> = {
    "door-automation": {
        title: "Door Automation Systems",
        subtitle: "Premium automatic solutions for glass, frame, and medical entryways.",
        features: ["Auto Frameless Sliding Door", "Auto Frame Sliding Door", "Auto Sliding Hermetic Sealed Hospital Door", "Auto Swing Door", "Emergency Backup Integration"],
        details: "Our door automation line offers seamless integration for healthcare, retail, and corporate sectors, prioritizing hygiene and user comfort."
    },
    "gate-automation": {
        title: "Gate Automation Solutions",
        subtitle: "Security and convenience for residential and industrial perimeters.",
        features: ["Auto Sliding Gate (Heavy & Light)", "Auto Sliding Folding Gate", "Auto Swing Gate Systems", "Auto Retractable / Telescopic Gates", "High-Torque Performance Motors"],
        details: "Engineered for maximum endurance, our gate systems provide reliable perimeter management for private and industrial estates."
    },
    "industrial-doors": {
        title: "High-Performance Industrial Doors",
        subtitle: "Specialized door systems for logistics, warehouses, and cold storage.",
        features: ["Industrial Sectional Door (Standard/Vertical/High/Low Lift)", "Hanger Doors for Large Openings", "High Speed PVC Rapid Roll Up Door", "Self-Repairing Zipper Doors", "Cold Storage Insulated Doors", "Motorized Rolling Shutters"],
        details: "We provide high-speed, durable doors that optimize traffic flow while maintaining strict temperature and environment control."
    },
    "barrier-turnstile": {
        title: "Barrier & Turnstile Systems",
        subtitle: "Advanced crowd control and vehicle access management hardware.",
        features: ["Rising Hydraulic/Electric Bollards", "Heavy Duty Boom Barriers", "Folding Arm Boom Barriers", "Full Body Height Turnstiles", "Fencing/Fence Style Boom Barriers"],
        details: "Secure your facility with our range of rugged barriers and turnstiles, designed for high-frequency traffic and maximum security."
    },
    "loading-equipment": {
        title: "Professional Loading Dock Equipment",
        subtitle: "Safe and efficient loading bay solutions for modern logistics.",
        features: ["Hydraulic/Manual Dock Levelers", "Inflatable Dock Shelters", "Standard Dock Shelters & Seals", "Dock Ramps for Vehicle Loading", "Integrated Safety Restraints"],
        details: "Minimize turnaround time and improve worker safety with our comprehensive line of loading bay hardware."
    },
    "interlocking-pass-box": {
        title: "Interlocking & Pass Box Systems",
        subtitle: "Contamination control systems for clean rooms and laboratories.",
        features: ["Multi-Door Interlock (2 to 8 Doors)", "Static Pass Box (Stainless Steel)", "Dynamic Pass Box with HEPA Filtration", "Clean Room Control Solutions", "Manual & Automatic Operation"],
        details: "Our interlocking systems ensure strict air pressure and flow control, essential for pharmacy, food, and high-tech manufacturing."
    },
    "hygiene-products": {
        title: "Hygiene & Environment Control",
        subtitle: "Products designed to maintain cleanliness and safety in commercial spaces.",
        features: ["Industrial & Commercial Air Curtains", "Insect Killers (Electric/Trap)", "PVC Strip Curtains (Clear/Polar)", "Washroom Hygiene Solutions", "Dust and Sound Barriers"],
        details: "Maintain a pest-free and climate-controlled environment with our specialized hygiene and protection hardware."
    },
    "accessories": {
        title: "Essential Automation Accessories",
        subtitle: "Complete range of sensors, locks, and control units for easy integration.",
        items: [
            { cat: "Locks", list: "Biometric Locks, EM Lock (Standard/Double), EM Drop Bolt Lock, Magnetic Reed Switch" },
            { cat: "Switches", list: "No Touch Sensor, Wireless Push Button, SS Push Button, Pull Cord Switch, Key Switch" },
            { cat: "Sensors", list: "Metal Loop Detector, Microwave Motion Sensor, Photo Cell, Dual Channel Safety Beam, Foot Sensor, Light Curtain" },
            { cat: "Hardware", list: "Heavy Duty Gate Wheels, Nylon Guide Rollers, Rack & Mounting Studs, Universal Remotes" }
        ],
        features: ["Certified Compatibility", "Plug-and-Play Setup", "Industrial Grade Durability", "Remote Programming Support"],
        details: "We stock a massive inventory of parts to ensure your automation systems stay operational 24/7 with minimal downtime."
    }
};

export default function ProductDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const data = productData[slug] || productData["door-automation"];

    const containerStyle: React.CSSProperties = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        width: '100%',
        boxSizing: 'border-box'
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* Product Hero */}
            <section style={{ backgroundColor: '#003366', color: '#ffffff', padding: '100px 0' }}>
                <div style={containerStyle}>
                    <Link href="/products" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f97316', textDecoration: 'none', marginBottom: '32px', fontWeight: '700' }}>
                        <ArrowLeft size={20} /> BACK TO PRODUCTS
                    </Link>
                    <div style={{ maxWidth: '800px' }}>
                        <h1 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '20px', lineHeight: '1.1' }}>{data.title}</h1>
                        <div style={{ width: '80px', height: '4px', backgroundColor: '#f97316', marginBottom: '30px' }}></div>
                        <p style={{ fontSize: '24px', color: '#cbd5e1', lineHeight: '1.4' }}>{data.subtitle}</p>
                    </div>
                </div>
            </section>

            {/* Product Content */}
            <section style={{ padding: '80px 0' }}>
                <div style={containerStyle}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '80px' }}>

                        {/* Description side */}
                        <div>
                            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#003366', marginBottom: '24px' }}>Expertly Engineered For You</h2>
                            <p style={{ fontSize: '18px', color: '#4b5563', lineHeight: '1.8', marginBottom: '40px' }}>
                                {data.details}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                {[
                                    { icon: ShieldCheck, title: "Industry Standard Safety", desc: "Meets all international compliance and safety regulations." },
                                    { icon: Clock, title: "Built for Longevity", desc: "Tested for millions of cycles in extreme weather conditions." },
                                    { icon: Settings, title: "Tailored Customization", desc: "Available in multiple sizes, colors, and configuration options." }
                                ].map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', gap: '20px' }}>
                                        <div style={{ color: '#f97316' }}><item.icon size={28} /></div>
                                        <div>
                                            <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}>{item.title}</h4>
                                            <p style={{ color: '#64748b', fontSize: '15px' }}>{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Features side */}
                        <div style={{ backgroundColor: '#f8fafc', padding: '50px', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                            <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#003366', marginBottom: '30px', textTransform: 'uppercase', letterSpacing: '1px' }}>Technical Range</h3>

                            {data.items ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {data.items.map((item: any, idx: number) => (
                                        <div key={idx} style={{ padding: '20px', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                                            <div style={{ fontSize: '14px', fontWeight: '800', color: '#f97316', marginBottom: '8px', textTransform: 'uppercase' }}>{item.cat}</div>
                                            <div style={{ fontSize: '15px', color: '#444', lineHeight: '1.4' }}>{item.list}</div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {data.features.map((feature: string, idx: number) => (
                                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '20px', backgroundColor: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                                            <CheckCircle2 size={24} color="#f97316" />
                                            <span style={{ fontSize: '18px', fontWeight: '600', color: '#334155' }}>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div style={{ marginTop: '50px', paddingTop: '40px', borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
                                <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '24px' }}>Interested in this specific range?</p>
                                <Link href="/contact" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    backgroundColor: '#003366',
                                    color: '#ffffff',
                                    padding: '16px 30px',
                                    borderRadius: '12px',
                                    fontWeight: '800',
                                    textDecoration: 'none',
                                    fontSize: '18px'
                                }}>
                                    <Phone size={20} /> GET A QUOTE NOW
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Categories Bar */}
            <section style={{ borderTop: '1px solid #f1f5f9', padding: '60px 0', backgroundColor: '#f8fafc' }}>
                <div style={containerStyle}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px' }}>
                        {Object.keys(productData).map((key) => (
                            <Link
                                key={key}
                                href={`/products/${key}`}
                                style={{
                                    color: key === slug ? '#f97316' : '#64748b',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '700',
                                    textTransform: 'uppercase'
                                }}
                            >
                                {key.replace(/-/g, ' ')}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
