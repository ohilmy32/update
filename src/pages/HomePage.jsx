import React, { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import IPhoneMockup from '../components/IPhoneMockup';
import { HeartIcon, ChatIcon, LayersIcon, PlayIcon, LocationIcon } from '../components/Icons';

import CourtshipSection from '../components/CourtshipSection';

const HomePage = () => {
    return (
        <>
            {/* 
        This is the "combined" hero section.
        We use the HeroSection extracted from gg.js (which has the typing animation),
        instead of the original hero section from new naseeb.js.
      */}
            <div style={{ paddingTop: '0', paddingBottom: '0px' }}>
                <HeroSection />
            </div>

            <section style={{
                padding: '100px 0',
                backgroundColor: 'var(--color-white)',
                borderRadius: 'var(--radius-card) var(--radius-card) 0 0',
                marginTop: '-40px', // Overlap slightly with hero for effect if needed, or adjust spacing
                zIndex: 2,
                position: 'relative'
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                    <div style={{ maxWidth: '600px', marginBottom: '60px' }}>
                        <h2 style={{
                            fontSize: '2.5rem',
                            color: 'var(--color-surface-dark)',
                            marginBottom: '16px',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1
                        }}>Designed for Depth,<br />Not Volume.</h2>
                        <p style={{
                            fontSize: '1.125rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.6
                        }}>Modern dating apps treat people as options. We treat you as a soul seeking a companion.</p>

                        <div style={{ marginTop: '48px', textAlign: 'left' }}>
                            <h3 style={{
                                fontSize: '1.5rem',
                                fontWeight: 700,
                                color: 'var(--color-surface-dark)',
                                marginBottom: '16px'
                            }}>Why Naseeb?</h3>
                            <div style={{
                                fontSize: '1.05rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.7,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px'
                            }}>
                                <p>Naseeb was built because modern dating apps aren’t designed for you to find your person. They’re designed to keep you swiping. The longer you stay on the app, the more they win, even if nothing goes anywhere.</p>
                                <p>Most matches don’t lead to anything. People swipe out of habit, boredom, or curiosity. Conversations fade. Intentions stay unclear. Time gets wasted.</p>
                                <p style={{ fontWeight: 600, color: 'var(--color-surface-dark)' }}>You already know what you’re looking for.</p>
                                <p>Traditional matchmakers can feel formal, expensive, and stuck in the past. Naseeb was built to bring modern technology to something timeless: helping you meet your life partner with intention and respect.</p>
                                <p>No doom swiping. Naseeb makes thoughtful matches and explains exactly why you were introduced, so trust starts from the first moment.</p>
                                <p>Your first meeting can be virtual or in person, whatever feels right.</p>
                                <p style={{ fontWeight: 600, color: 'var(--color-accent)' }}>Naseeb doesn’t win by keeping you on the app. Naseeb wins when you do!</p>
                            </div>
                        </div>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '32px'
                    }}>
                        <FeatureCard
                            icon={<ChatIcon />}
                            title="No More Doom Swiping"
                            description="Naseeb knows who you are and matches you with purpose."
                        />
                        <FeatureCard
                            icon={<LayersIcon />}
                            title="Values Aligned"
                            description="Naseeb delves deep into niyyah, boundaries, and lifestyle to ensure you only meet people compatible with your path."
                        />
                        <FeatureCard
                            icon={<HeartIcon />}
                            title="Intentional Matches"
                            description="Naseeb matches you thoughtfully and shares the reasoning behind every introduction, so trust begins before the conversation does."
                        />
                    </div>
                </div>
            </section>

            <CourtshipSection />

            <section style={{ padding: '100px 0' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '80px',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h2 style={{
                                fontSize: '3rem',
                                color: 'var(--color-surface-dark)',
                                marginBottom: '24px',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Meet your AI Matchmaker</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                Naseeb is your AI matchmaker that sees you with the matches that are truly the best for you.
                            </p>
                            <p style={{
                                marginBottom: '32px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                No profile, no swipe.
                            </p>
                            <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: 'var(--color-surface-dark)',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                transition: 'transform 0.2s ease'
                            }}>
                                Get Started
                            </a>
                        </div>
                        <IPhoneMockup>
                            <div style={{
                                background: 'var(--color-surface-dark)',
                                padding: '16px 20px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: 'var(--color-accent)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <HeartIcon style={{ stroke: 'white', width: '16px', height: '16px' }} />
                                    </div>
                                    <div>
                                        <h3 style={{
                                            color: 'white',
                                            fontSize: '1rem',
                                            marginBottom: '2px',
                                            fontWeight: 700
                                        }}>Naseeb</h3>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.6)',
                                            fontSize: '0.8rem',
                                            margin: 0
                                        }}>1 min</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{
                                flex: 1,
                                background: 'var(--color-bg)',
                                padding: '20px 16px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center'
                            }}>
                                <div style={{
                                    background: 'white',
                                    borderRadius: '20px',
                                    padding: '20px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                                }}>
                                    <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '15px',
                                            backgroundImage: 'url(https://res.cloudinary.com/df1qocyat/image/upload/v1769719668/yasmin_qox2hc.jpg)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}></div>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '15px',
                                            backgroundImage: 'url(https://res.cloudinary.com/df1qocyat/image/upload/v1769719668/unnamed-3_so2yif.jpg)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}></div>
                                    </div>
                                    <div>
                                        <p style={{
                                            color: 'var(--color-text-main)',
                                            margin: 0,
                                            fontWeight: 600,
                                            marginBottom: '8px'
                                        }}>Meet Yasmin. We think you’d be a great match.</p>
                                        <p style={{
                                            color: 'var(--color-text-muted)',
                                            margin: 0,
                                            fontSize: '0.9rem',
                                            lineHeight: 1.4
                                        }}>
                                            Yasmin, 28, is Moroccan and lives in New York City. She’s an architect, prays five times a day, and values intention, sincerity, and a life rooted in faith.
                                        </p>
                                        <p style={{
                                            fontWeight: 500,
                                            marginTop: '12px',
                                            color: 'var(--color-accent)',
                                            margin: '12px 0 0 0'
                                        }}>Tap to meet Yasmin.</p>
                                    </div>
                                </div>
                            </div>
                        </IPhoneMockup>
                    </div>
                </div>
            </section>

            <section style={{
                background: 'var(--color-surface-dark)',
                padding: '100px 0',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '80px',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h2 style={{
                                fontSize: '3rem',
                                color: 'white',
                                marginBottom: '24px',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Naseeb brings you together with intention and respect.</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'rgba(255,255,255,0.8)',
                                lineHeight: 1.6
                            }}>
                                No small talk, no awkwardness, just meaningful conversation. All you have to do is show up with sincerity.
                            </p>
                            <p style={{
                                marginBottom: '32px',
                                fontSize: '1.125rem',
                                color: 'rgba(255,255,255,0.8)',
                                lineHeight: 1.6
                            }}>
                                No small talk, no awkwardness, just meaningful conversation. All you have to do is show up with sincerity.
                                <br /><br />
                                Your Naseeb thoughtfully arranges your first meeting according to your mutual preferences and Islamic values.
                            </p>
                            <a href="https://mcnffge73ho.typeform.com/to/Uo1qyaDL" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: 'var(--color-accent)',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                transition: 'transform 0.2s ease',
                                boxShadow: '0 4px 20px rgba(217, 108, 44, 0.3)'
                            }}>
                                Get Started
                            </a>
                        </div>
                        <IPhoneMockup>
                            <div style={{
                                background: 'var(--color-accent)',
                                padding: '16px 20px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        background: 'white',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <HeartIcon style={{ stroke: 'var(--color-accent)', width: '16px', height: '16px' }} />
                                    </div>
                                    <div>
                                        <h3 style={{
                                            color: 'white',
                                            fontSize: '1rem',
                                            marginBottom: '2px',
                                            fontWeight: 700
                                        }}>Naseeb</h3>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.8)',
                                            fontSize: '0.8rem',
                                            margin: 0
                                        }}>Just now</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{
                                background: 'white',
                                padding: '20px 16px',
                                flex: 1
                            }}>
                                <div style={{
                                    background: 'var(--color-bg)',
                                    borderRadius: '20px',
                                    padding: '20px',
                                    marginBottom: '16px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        marginBottom: '16px'
                                    }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            background: 'var(--color-accent)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <LocationIcon />
                                        </div>
                                        <div>
                                            <h4 style={{
                                                fontWeight: 600,
                                                color: 'var(--color-surface-dark)',
                                                margin: 0,
                                                fontSize: '1rem'
                                            }}>Masjid Al-Noor Café</h4>
                                            <p style={{
                                                color: 'var(--color-text-muted)',
                                                margin: 0,
                                                fontSize: '0.85rem'
                                            }}>Tomorrow, 3:00 PM</p>
                                        </div>
                                    </div>
                                    <p style={{
                                        color: 'var(--color-text-main)',
                                        marginBottom: '16px',
                                        fontSize: '0.9rem',
                                        lineHeight: 1.4
                                    }}>
                                        Perfect for a respectful first meeting. Family-friendly environment with excellent tea and quiet conversation areas.
                                    </p>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button style={{
                                            flex: 1,
                                            background: 'var(--color-accent)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '12px',
                                            borderRadius: '25px',
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                            cursor: 'pointer'
                                        }}>Confirm Meeting</button>
                                        <button style={{
                                            flex: 1,
                                            background: 'transparent',
                                            color: 'var(--color-text-muted)',
                                            border: '1px solid #ddd',
                                            padding: '12px',
                                            borderRadius: '25px',
                                            fontWeight: 500,
                                            fontSize: '0.9rem',
                                            cursor: 'pointer'
                                        }}>Suggest Virtual</button>
                                    </div>
                                </div>
                                <div style={{
                                    textAlign: 'center',
                                    padding: '16px',
                                    color: 'var(--color-text-muted)',
                                    fontSize: '0.8rem'
                                }}>
                                    💬 Naseeb will facilitate respectful conversation starters
                                </div>
                            </div>
                        </IPhoneMockup>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '60px',
                        alignItems: 'center'
                    }}>
                        <img
                            src="https://res.cloudinary.com/df1qocyat/image/upload/v1769719144/unnamed-2_mwzaoh.jpg"
                            alt="Couple walking"
                            style={{
                                width: '100%',
                                height: '600px',
                                objectFit: 'cover',
                                borderRadius: 'var(--radius-card)',
                                filter: 'sepia(20%)'
                            }}
                        />
                        <div style={{ paddingRight: '40px' }}>
                            <span style={{
                                display: 'inline-block',
                                color: 'var(--color-surface-dark)',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginBottom: '16px'
                            }}>Our Mission</span>
                            <h2 style={{
                                fontSize: '3rem',
                                marginBottom: '24px',
                                color: 'var(--color-surface-dark)',
                                fontWeight: 700,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1
                            }}>Protecting Human Connection.</h2>
                            <p style={{
                                marginBottom: '24px',
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                Naseeb was created in response to the exhaustion of modern dating platforms. We believe AI shouldn't replace human connection, but protect it.
                            </p>
                            <p style={{
                                fontSize: '1.125rem',
                                color: 'var(--color-text-muted)',
                                lineHeight: 1.6
                            }}>
                                By removing the noise of infinite options, we make space for sincerity, faith, and the possibility of building a life together.
                            </p>
                            <a href="#" style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                backgroundColor: 'var(--color-surface-dark)',
                                color: 'var(--color-white)',
                                padding: '18px 40px',
                                borderRadius: 'var(--radius-button)',
                                fontWeight: 600,
                                textDecoration: 'none',
                                marginTop: '32px',
                                transition: 'transform 0.2s ease'
                            }}>
                                Join the Waitlist
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
