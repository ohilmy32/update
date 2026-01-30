import React from 'react';
import { HeartIcon, ArrowUpIcon } from './Icons';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{
            backgroundColor: 'var(--color-surface-dark)',
            color: 'var(--color-white)',
            padding: '80px 0 40px 0',
            borderRadius: 'var(--radius-card) var(--radius-card) 0 0',
            position: 'relative'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 1fr)',
                    gap: '40px',
                    marginBottom: '60px'
                }}>
                    <div>
                        <h2 style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            fontSize: '2rem',
                            marginBottom: '24px',
                            fontWeight: 700,
                            fontFamily: 'var(--font-pencerio)',
                            color: 'var(--color-white)',
                            letterSpacing: '-0.02em'
                        }}>
                            naseeb.
                        </h2>
                        <p style={{
                            color: 'rgba(255,255,255,0.6)',
                            maxWidth: '300px',
                            fontSize: '1.125rem',
                            lineHeight: 1.6
                        }}>Halal, intentional, and intelligent matchmaking for the modern Muslim.</p>
                    </div>
                </div>
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '32px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.4)'
                }}>
                    © 2026 Naseeb Inc. All rights reserved.
                </div>
                <div
                    onClick={scrollToTop}
                    style={{
                        position: 'absolute',
                        bottom: '40px',
                        right: '40px',
                        width: '48px',
                        height: '48px',
                        backgroundColor: 'var(--color-accent)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                    }}
                >
                    <ArrowUpIcon />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
