"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail } from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    {
        name: "Products",
        href: "/products",
        dropdown: [
            { name: "Door Automation", href: "/products/door-automation" },
            { name: "Gate Automation", href: "/products/gate-automation" },
            { name: "Industrial Doors", href: "/products/industrial-doors" },
            { name: "Barrier & Turnstile", href: "/products/barrier-turnstile" },
            { name: "Loading Equipment", href: "/products/loading-equipment" },
            { name: "Interlocking & Pass Box", href: "/products/interlocking-pass-box" },
            { name: "Hygiene Products", href: "/products/hygiene-products" },
            { name: "Accessories", href: "/products/accessories" },
        ]
    },
    { name: "Contact Us", href: "/contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const pathname = usePathname();

    // Handle window resize for explicit mobile/desktop logic
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    // Style objects to ensure they are always applied
    const headerStyle: React.CSSProperties = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 2000,
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 15px rgba(0,0,0,0.1)',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        width: '100%'
    };

    const topBarStyle: React.CSSProperties = {
        backgroundColor: '#003366',
        color: '#ffffff',
        padding: '10px 0',
        fontSize: '14px',
        display: 'flex',
        justifyContent: 'center'
    };

    const containerStyle: React.CSSProperties = {
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '25px'
    };

    const navContainerStyle: React.CSSProperties = {
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #eeeeee',
        height: '80px',
        display: 'flex',
        alignItems: 'center'
    };

    const navInnerStyle: React.CSSProperties = {
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    };

    const logoStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none'
    };

    const logoBadgeStyle: React.CSSProperties = {
        backgroundColor: '#003366',
        color: '#ffffff',
        padding: '6px 10px',
        borderRadius: '4px',
        fontWeight: '900',
        fontSize: '18px'
    };

    const logoTextStyle: React.CSSProperties = {
        fontSize: '22px',
        fontWeight: '800',
        color: '#003366',
        textTransform: 'uppercase',
        letterSpacing: '-0.5px'
    };

    const desktopNavStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '30px'
    };

    const linkStyle = (href: string): React.CSSProperties => ({
        color: pathname === href ? '#f97316' : '#333333',
        fontWeight: pathname === href ? '700' : '500',
        textDecoration: 'none',
        fontSize: '16px',
        transition: 'all 0.2s ease'
    });

    const quoteButtonStyle: React.CSSProperties = {
        backgroundColor: '#f97316',
        color: '#ffffff',
        padding: '12px 24px',
        borderRadius: '4px',
        fontWeight: '700',
        textDecoration: 'none',
        fontSize: '14px',
        letterSpacing: '0.5px'
    };

    const mobileMenuButtonStyle: React.CSSProperties = {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const mobileNavStyle: React.CSSProperties = {
        position: 'absolute',
        top: '110px', // height of top bar + main nav
        left: 0,
        right: 0,
        backgroundColor: '#ffffff',
        boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        padding: '10px 0',
        borderTop: '1px solid #eeeeee'
    };

    return (
        <header style={headerStyle}>
            {/* Top Contact Bar */}
            <div style={topBarStyle}>
                <div style={containerStyle}>
                    <a href="tel:+919589172217" style={{ color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <Phone size={14} color="#f97316" /> +91-95891 72217
                    </a>
                    <a href="mailto:sales@abteck.in" style={{ color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <Mail size={14} color="#f97316" /> sales@abteck.in
                    </a>
                </div>
            </div>

            {/* Main Navigation Row */}
            <div style={navContainerStyle}>
                <div style={navInnerStyle}>

                    {/* Logo Area */}
                    <Link href="/" style={logoStyle}>
                        <img
                            src="/images/logo.png"
                            alt="AB Teck Automation"
                            style={{
                                height: isMobile ? '45px' : '65px',
                                width: 'auto',
                                display: 'block'
                            }}
                        />
                    </Link>

                    {/* Nav Links (Desktop) */}
                    {!isMobile && (
                        <nav style={desktopNavStyle}>
                            {navItems.map((item) => (
                                <Link key={item.name} href={item.href} style={linkStyle(item.href)}>
                                    {item.name}
                                </Link>
                            ))}
                            <Link href="/contact" style={quoteButtonStyle}>
                                GET A QUOTE
                            </Link>
                        </nav>
                    )}

                    {/* Mobile Menu Trigger */}
                    {isMobile && (
                        <button onClick={toggleMenu} style={mobileMenuButtonStyle}>
                            {isOpen ? <X size={28} color="#003366" /> : <Menu size={28} color="#003366" />}
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {isMobile && isOpen && (
                <div style={mobileNavStyle}>
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            style={{
                                ...linkStyle(item.href),
                                padding: '15px 25px',
                                borderLeft: pathname === item.href ? '5px solid #f97316' : 'none',
                                backgroundColor: pathname === item.href ? '#fff7ed' : 'transparent',
                                display: 'block'
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        style={{
                            ...quoteButtonStyle,
                            margin: '15px 25px',
                            textAlign: 'center'
                        }}
                        onClick={() => setIsOpen(false)}
                    >
                        REQUEST FREE QUOTE
                    </Link>
                </div>
            )}
        </header>
    );
}
