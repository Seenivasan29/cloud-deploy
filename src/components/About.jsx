import React from 'react';
import {
    ShieldCheck,
    Zap,
    GitMerge,
    Globe,
    Cpu,
    CheckCircle2,
    Lock,
    BarChart3,
    Server,
    CloudLightning
} from 'lucide-react';

export default function About() {
    const pillars = [
        {
            icon: <GitMerge size={24} style={{ color: 'var(--color-cyan)' }} />,
            title: 'Branch-Based Routing',
            description: 'Strict environment isolation where main branch pushes automatically deploy to Production and staging branch triggers live preview builds.'
        },
        {
            icon: <CloudLightning size={24} style={{ color: 'var(--color-purple)' }} />,
            title: 'Zero-Downtime Releases',
            description: 'Hassle-free deployment flow. S3 object versioning and atomic CloudFront invalidations guarantee zero user interruption.'
        },
        {
            icon: <Globe size={24} style={{ color: 'var(--color-emerald)' }} />,
            title: 'Edge Acceleration',
            description: 'Multi-layer global CDN architecture utilizing CloudFront and Cloudflare edge workers for sub-15ms Time-To-First-Byte.'
        },
        {
            icon: <ShieldCheck size={24} style={{ color: 'var(--color-amber)' }} />,
            title: 'Automated CI Quality Gates',
            description: 'GitHub Actions automatically runs linter checks, React bundle size analysis, and static site integrity tests before deployment.'
        }
    ];

    return (
        <section id="about" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="container">

                {/* Section Header */}
                <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px auto' }}>
                    <div style={{
                        color: 'var(--color-cyan)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                    }}>
                        Architecture Overview
                    </div>
                    <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '16px' }}>
                        Built for Extreme Speed, Reliability & Security
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                        CloudDeploy demonstrates a enterprise-grade DevOps architecture for modern single-page applications.
                        By decoupling static asset compilation from hosting, we achieve infinite scalability at minimal operational cost.
                    </p>
                </div>

                {/* 4 Core Feature Cards Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '24px',
                    marginBottom: '60px'
                }}>
                    {pillars.map((pillar, idx) => (
                        <div
                            key={idx}
                            className="glass-panel"
                            style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {pillar.icon}
                            </div>
                            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', fontWeight: 700 }}>{pillar.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                {pillar.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Architecture Spec Comparison Box */}
                <div className="glass-panel glass-panel-glow" style={{ padding: '36px', borderRadius: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'center' }}>
                        <div>
                            <span className="tech-badge" style={{ color: 'var(--color-cyan)', marginBottom: '12px', display: 'inline-block' }}>
                                Why Static DevOps?
                            </span>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.3 }}>
                                Replacing Heavy Servers with Global Edge Static Assets
                            </h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '20px' }}>
                                Traditional SSR servers introduce cold starts, memory leaks, and single points of failure.
                                With our React + Vite static output synced directly to AWS S3 and cached by CloudFront and Cloudflare,
                                every visitor gets lightning-fast static file delivery served straight from the nearest CDN edge node.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {[
                                    'Pure client-side execution with zero backend server dependencies',
                                    'Instant global invalidation via CloudFront API',
                                    'Automated HTTPS SSL certificate issuance via Cloudflare TLS',
                                    'Automatic build artifact compression (Gzip + Brotli)'
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                                        <CheckCircle2 size={16} style={{ color: 'var(--color-emerald)', flexShrink: 0 }} />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Visual Metric Comparison Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div style={{
                                background: 'rgba(11, 15, 25, 0.9)',
                                border: '1px solid rgba(0, 240, 255, 0.2)',
                                padding: '20px',
                                borderRadius: '14px',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-cyan)', fontFamily: 'var(--font-mono)' }}>100%</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '4px', fontWeight: 600 }}>Uptime SLA</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>AWS S3 + CDN redundancy</div>
                            </div>

                            <div style={{
                                background: 'rgba(11, 15, 25, 0.9)',
                                border: '1px solid rgba(139, 92, 246, 0.2)',
                                padding: '20px',
                                borderRadius: '14px',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-purple)', fontFamily: 'var(--font-mono)' }}>0ms</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '4px', fontWeight: 600 }}>Server Cold Starts</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>Pre-rendered static bundle</div>
                            </div>

                            <div style={{
                                background: 'rgba(11, 15, 25, 0.9)',
                                border: '1px solid rgba(16, 185, 129, 0.2)',
                                padding: '20px',
                                borderRadius: '14px',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-emerald)', fontFamily: 'var(--font-mono)' }}>&lt; 50ms</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '4px', fontWeight: 600 }}>Global Latency</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>Cloudflare Edge Cache</div>
                            </div>

                            <div style={{
                                background: 'rgba(11, 15, 25, 0.9)',
                                border: '1px solid rgba(245, 158, 11, 0.2)',
                                padding: '20px',
                                borderRadius: '14px',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-amber)', fontFamily: 'var(--font-mono)' }}>$0.00</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '4px', fontWeight: 600 }}>Idle Compute Cost</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>Pay only for data egress</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
