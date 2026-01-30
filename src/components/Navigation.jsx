import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from './Icons';

const Navigation = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 50) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav style={{
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            backgroundColor: 'transparent',
            padding: '24px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000,
            opacity: isVisible ? 1 : 0,
            pointerEvents: isVisible ? 'auto' : 'none',
            transition: 'opacity 0.3s ease'
        }}>
            <Link to="/" style={{
                color: 'var(--color-surface-dark)',
                fontFamily: 'var(--font-pencerio)',
                fontWeight: 700,
                fontSize: '2rem',
                textDecoration: 'none',
                letterSpacing: '-0.02em'
            }}>
                naseeb.
            </Link>
            <div style={{ display: 'flex', gap: '32px' }}>
                {/* Links removed as per request */}
            </div>
            <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                backgroundColor: 'var(--color-surface-dark)',
                color: 'var(--color-white)',
                padding: '10px 24px',
                borderRadius: 'var(--radius-button)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'all 0.3s ease'
            }}>Download App</a>
        </nav>
    );
};

export default Navigation;
