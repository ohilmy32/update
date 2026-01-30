import React, { useState } from 'react';

const PlayIcon = () => (
    <svg viewBox="0 0 24 24" style={{ width: '32px', height: '32px', fill: '#fff' }}>
        <path d="M8 5v14l11-7z"></path>
    </svg>
);

const ScrollBadgeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M12 5v14M19 12l-7 7-7-7"></path>
    </svg>
);

const TypingIndicator = () => {
    const dotStyle = (delay) => ({
        width: '6px',
        height: '6px',
        background: '#fff',
        borderRadius: '50%',
        animation: `bounce 1.4s infinite ease-in-out both`,
        animationDelay: delay
    });

    return (
        <div style={{ display: 'flex', gap: '4px', padding: '1rem', opacity: 0.6 }}>
            <div style={dotStyle('-0.32s')}></div>
            <div style={dotStyle('-0.16s')}></div>
            <div style={dotStyle('0s')}></div>
        </div>
    );
};

const HeroCard = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section style={{
            backgroundColor: 'var(--card-cream)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--pad-inner)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            minHeight: '600px'
        }}>
            <div style={{
                position: 'absolute',
                bottom: '-50px',
                right: '-50px',
                width: '400px',
                height: '400px',
                backgroundImage: 'url(https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=2787&auto=format&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '32px',
                filter: 'grayscale(100%) sepia(20%) contrast(1.1)',
                opacity: 0.1,
                zIndex: 0,
                pointerEvents: 'none',
                transform: 'rotate(-5deg)'
            }}></div>

            <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{
                    marginBottom: '1rem',
                    color: 'var(--accent-orange)',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase'
                }}>
                    Reimagining Courtship
                </div>

                <h1 style={{
                    fontSize: '3.5rem',
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                    marginBottom: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--text-dark)',
                    fontFamily: 'var(--font-jakarta)'
                }}>Where faith meets forever.</h1>

                <p style={{
                    fontSize: '1.1rem',
                    lineHeight: 1.6,
                    color: 'var(--text-muted)',
                    maxWidth: '90%',
                    marginBottom: '3rem'
                }}>
                    Swiping reduces humans to options. Naseeb restores the dignity of courtship through guided, values-based conversation.
                    Let our AI help you articulate your <i>niyyah</i> for marriage.
                </p>

                <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none' }}>
                    <button
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        style={{
                            width: '80px',
                            height: '80px',
                            backgroundColor: 'var(--accent-orange)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'transform 0.4s var(--ease)',
                            border: 'none',
                            boxShadow: '0 10px 20px rgba(230, 93, 37, 0.3)',
                            transform: isHovered ? 'scale(1.1)' : 'scale(1)'
                        }}
                    >
                        <PlayIcon />
                    </button>
                    <span style={{
                        fontWeight: 600,
                        fontSize: '1.1rem',
                        color: 'var(--text-dark)'
                    }}>Begin the Conversation</span>
                </a>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                right: '2rem',
                width: '40px',
                height: '40px',
                background: 'var(--card-dark)',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <ScrollBadgeIcon />
            </div>
        </section>
    );
};

const AICard = () => {
    const messageStyle = (isUser = false) => ({
        background: isUser ? 'var(--accent-orange)' : 'rgba(255,255,255,0.05)',
        padding: '1.5rem',
        borderRadius: '20px',
        borderBottomLeftRadius: isUser ? '20px' : '4px',
        borderBottomRightRadius: isUser ? '4px' : '20px',
        fontSize: '1rem',
        lineHeight: 1.5,
        animation: 'floatIn 0.8s var(--ease) forwards',
        opacity: 0,
        transform: 'translateY(20px)',
        border: isUser ? 'none' : '1px solid rgba(255,255,255,0.05)',
        borderLeft: isUser ? 'none' : '2px solid var(--accent-orange)',
        color: isUser ? 'white' : 'inherit',
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: '80%',
        animationDelay: isUser ? '1s' : '0.2s'
    });

    return (
        <section style={{
            backgroundColor: 'var(--card-dark)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--pad-inner)',
            color: 'var(--text-light)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
            minHeight: '600px'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '2rem'
            }}>
                <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 700 }}>Your Personal Matchmaker</h3>
                    <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>Powered by sincerity, not algorithms.</p>
                </div>
                <span style={{
                    background: 'rgba(255,255,255,0.1)',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>AI Beta</span>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                marginTop: 'auto'
            }}>
                <div style={messageStyle(false)}>
                    Assalamu alaykum. I'm here to help you find a partner who shares your values. Instead of a bio, let's talk. How does your faith influence your daily decisions?
                </div>
                <div style={messageStyle(true)}>
                    It's central to everything. I'm looking for someone who balances deen with their career ambitions.
                </div>
                <TypingIndicator />
            </div>

            <div style={{
                marginTop: 'auto',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                opacity: 0.6
            }}>
                <div>
                    <b style={{ display: 'block', color: '#fff', fontSize: '1.2rem', marginBottom: '0.2rem' }}>0</b>
                    Swipes
                </div>
                <div>
                    <b style={{ display: 'block', color: '#fff', fontSize: '1.2rem', marginBottom: '0.2rem' }}>100%</b>
                    Intentionality
                </div>
                <div>
                    <b style={{ display: 'block', color: '#fff', fontSize: '1.2rem', marginBottom: '0.2rem' }}>Halal</b>
                    Verified
                </div>
            </div>
        </section>
    );
};

const CourtshipSection = () => {
    return (
        <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-rust)' }}>
            <div className="courtship-grid" style={{
                maxWidth: '1400px',
                margin: '0 auto',
                padding: '0 40px',
            }}>
                <HeroCard />
                <AICard />
            </div>
        </section>
    );
};

export default CourtshipSection;
