"use client";

import { MapPin, Phone, Mail, Clock, Send, Globe } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                setStatus('success');
                setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
            } else {
                setStatus('error');
                setErrorMessage(result.error || "Configuration error on server.");
            }
        } catch (err: any) {
            setStatus('error');
            setErrorMessage("Connection error. Please check if the server is running correctly.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const containerStyle: React.CSSProperties = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        width: '100%',
        boxSizing: 'border-box'
    };

    const cardStyle: React.CSSProperties = {
        backgroundColor: '#ffffff',
        padding: '30px',
        borderRadius: '16px',
        border: '1px solid #f1f5f9',
        boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        transition: 'transform 0.2s ease'
    };

    const iconCircleStyle: React.CSSProperties = {
        width: '60px',
        height: '60px',
        backgroundColor: '#fff7ed',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#f97316',
        flexShrink: 0
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '14px 20px',
        border: '2px solid #f1f5f9',
        borderRadius: '10px',
        fontSize: '16px',
        outline: 'none',
        boxSizing: 'border-box',
        backgroundColor: '#f8fafc',
        transition: 'border-color 0.2s ease'
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* Contact Hero */}
            <section style={{
                position: 'relative',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                backgroundImage: 'url("/images/contact-hero.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#ffffff',
            }}>
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,51,102,0.85)', zIndex: 1 }}></div>
                <div style={{ ...containerStyle, position: 'relative', zIndex: 2 }}>
                    <div style={{ maxWidth: '600px' }}>
                        <h1 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '15px' }}>Connect <span style={{ color: '#f97316' }}>With Us</span></h1>
                        <p style={{ fontSize: '20px', color: '#e2e8f0', lineHeight: '1.6' }}>
                            Have questions about our automation systems? Our expert consultants are ready to help you find the right solution.
                        </p>
                    </div>
                </div>
            </section>

            {/* Modern Contact Grid */}
            <section style={{ padding: '100px 0' }}>
                <div style={containerStyle}>

                    {/* Top Info Row */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '24px',
                        marginBottom: '80px'
                    }}>
                        {[
                            { icon: Phone, title: 'Call Us Now', val: '+91-95891 72217', sub: 'Available Mon-Sat' },
                            { icon: Mail, title: 'Email Support', val: 'sales@abteck.in', sub: '24/7 Response' },
                            { icon: Globe, title: 'Global Office', val: 'Indore, India', sub: 'Main Hub' },
                            { icon: Clock, title: 'Working Hours', val: '9 AM - 6 PM', sub: 'Except Sunday' }
                        ].map((item, idx) => (
                            <div key={idx} style={cardStyle}>
                                <div style={iconCircleStyle}><item.icon size={28} /></div>
                                <div>
                                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>{item.title}</div>
                                    <div style={{ fontSize: '17px', fontWeight: '800', color: '#003366', marginTop: '2px' }}>{item.val}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Form & Map Section */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px' }}>

                        {/* Form Side */}
                        <div style={{
                            backgroundColor: '#ffffff',
                            padding: '60px',
                            borderRadius: '24px',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.06)',
                            border: '1px solid #f1f5f9'
                        }}>
                            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#003366', marginBottom: '40px' }}>Send Priority Message</h2>
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                                {status === 'success' && (
                                    <div style={{ padding: '15px', backgroundColor: '#ecfdf5', color: '#065f46', borderRadius: '10px', fontWeight: '600', textAlign: 'center' }}>
                                        ✓ Message sent successfully! We will contact you soon.
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div style={{ padding: '15px', backgroundColor: '#fef2f2', color: '#991b1b', borderRadius: '10px', fontWeight: '600', textAlign: 'center' }}>
                                        ✕ {errorMessage}
                                    </div>
                                )}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: '#64748b' }}>Full Name *</label>
                                        <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" style={inputStyle} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: '#64748b' }}>Work Email *</label>
                                        <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@company.com" style={inputStyle} />
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: '#64748b' }}>Phone Number</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" style={inputStyle} />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: '#64748b' }}>Subject / Interest</label>
                                    <select name="subject" value={formData.subject} onChange={handleChange} style={inputStyle}>
                                        <option value="">Choose an option...</option>
                                        <option value="quote">Request a System Quote</option>
                                        <option value="support">Service & Maintenance</option>
                                        <option value="business">Partnership Opportunity</option>
                                    </select>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '10px', color: '#64748b' }}>Detailed Requirements *</label>
                                    <textarea name="message" required value={formData.message} onChange={handleChange} placeholder="Tell us about your space and needs..." rows={5} style={{ ...inputStyle, resize: 'none' }} />
                                </div>

                                <button type="submit" disabled={status === 'loading'} style={{
                                    backgroundColor: status === 'loading' ? '#94a3b8' : '#f97316',
                                    color: '#ffffff',
                                    padding: '20px',
                                    borderRadius: '12px',
                                    fontWeight: '800',
                                    border: 'none',
                                    cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                                    fontSize: '18px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    boxShadow: status === 'loading' ? 'none' : '0 15px 30px rgba(249,115,22,0.3)',
                                    transition: 'all 0.2s'
                                }}>
                                    {status === 'loading' ? 'SENDING...' : 'SEND INQUIRY'} <Send size={20} />
                                </button>
                            </form>
                        </div>

                        {/* Address & Visual Side */}
                        <div style={{ paddingTop: '40px' }}>
                            <div style={{ marginBottom: '50px' }}>
                                <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#003366', marginBottom: '20px' }}>Our Headquarters</h3>
                                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '48px', height: '48px', backgroundColor: '#003366', color: '#ffffff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '5px' }}>Registered Office</p>
                                        <p style={{ fontSize: '16px', color: '#64748b', lineHeight: '1.6' }}>
                                            Infront of Pnb Bank, 4/2, Rau - Pithampur Rd,<br />Sonway, Indore, Madhya Pradesh 453331
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                height: '350px',
                                backgroundColor: '#f1f5f9',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                border: '1px solid #e2e8f0',
                                position: 'relative'
                            }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.2036495684614!2d75.804987!3d22.646197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962f95880000001%3A0x6d9f588000000000!2sPNB%20Bank!5e0!3m2!1sen!2sin!4v1707823456789!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Social Links Bar */}
            <section style={{ borderTop: '1px solid #f1f5f9', padding: '40px 0' }}>
                <div style={{ ...containerStyle, display: 'flex', justifyContent: 'center', gap: '40px' }}>
                    {['LinkedIn', 'Facebook', 'Twitter', 'Instagram'].map(platform => (
                        <a key={platform} href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {platform}
                        </a>
                    ))}
                </div>
            </section>
        </div>
    );
}
