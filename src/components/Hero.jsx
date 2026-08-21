import React from 'react';
import {
    GitBranch,
    Terminal,
    ArrowRight,
    Zap,
    CheckCircle,
    Server,
    Cloud,
    ShieldCheck,
    Play,
    Layers,
    Sparkles
} from 'lucide-react';

export default function Hero({ onOpenSimulator, onOpenYaml }) {
    return (
        <section id="home" style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative', overflow: 'hidden' }}>

            {/* Glow background accents */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '600px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 70%)',
                filter: 'blur(60px)',
                pointerEvents: 'none',
                zIndex: 0
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>

                {/* Top Announcement Pill */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(0, 240, 255, 0.25)',
                        padding: '6px 16px',
                        borderRadius: '30px',
                        fontSize: '0.825rem',
                        backdropFilter: 'blur(8px)'
                    }}>
                        <span className="pulse-dot emerald"></span>
                        <span style={{ color: 'var(--text-muted)' }}>Automated Static Site Delivery Pipeline</span>
                        <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
                        <span style={{ color: 'var(--color-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Sparkles size={12} /> React + Vite + AWS + Cloudflare
                        </span>
                    </div>
                </div>

                {/* Hero Title & Subtitle */}
                <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 40px auto' }}>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: 800,
                        lineHeight: 1.15,
                        marginBottom: '20px'
                    }}>
                        Modern DevOps <span className="gradient-text">CI/CD Pipeline</span> for Static Web Apps
                    </h1>
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                        color: 'var(--text-muted)',
                        lineHeight: 1.6,
                        fontWeight: 400
                    }}>
                        Streamline your frontend releases from <strong>Git push</strong> to global edge delivery.
                        Automated matrix builds with <strong>GitHub Actions</strong>, hosted on <strong>AWS S3</strong>,
                        accelerated by <strong>CloudFront CDN</strong>, and protected by <strong>Cloudflare</strong>.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '32px', flexWrap: 'wrap' }}>
                        <button onClick={onOpenSimulator} className="btn-primary">
                            <Play size={16} /> Run Live Pipeline Simulation
                        </button>
                        <a href="#deployment-flow" className="btn-secondary">
                            Explore Deployment Flow <ArrowRight size={16} />
                        </a>
                    </div>
                </div>

                {/* Live Status Preview Cards Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px',
                    marginTop: '50px'
                }}>

                    {/* Branch Environment Card - Production */}
                    <div className="glass-panel glass-panel-glow" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div>
                                <span className="branch-badge main">
                                    <GitBranch size={13} /> main
                                </span>
                                <h3 style={{ fontSize: '1.1rem', marginTop: '8px', color: '#ffffff' }}>Production Environment</h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-emerald)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <CheckCircle size={13} /> Live
                                </span>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Automatic deployment triggered on merge to <code>main</code>. Deployed directly to AWS S3 production bucket & CloudFront edge cache.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-dim)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
                            <span>Target: <strong>AWS S3 + CloudFront</strong></span>
                            <span>CDN Latency: <strong>12ms</strong></span>
                        </div>
                    </div>

                    {/* Branch Environment Card - Staging */}
                    <div className="glass-panel glass-panel-glow" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div>
                                <span className="branch-badge staging">
                                    <GitBranch size={13} /> staging
                                </span>
                                <h3 style={{ fontSize: '1.1rem', marginTop: '8px', color: '#ffffff' }}>Staging Environment</h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '0.75rem', color: '#fbbf24', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <span className="pulse-dot amber"></span> Active Sync
                                </span>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Continuous preview testing environment for pull requests and staging branch builds with automated ESLint and build verification.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-dim)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' }}>
                            <span>Target: <strong>AWS S3 Staging</strong></span>
                            <span>Auto-Rollback: <strong>Enabled</strong></span>
                        </div>
                    </div>

                    {/* Key Pipeline Stats Card */}
                    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-purple)', marginBottom: '12px' }}>
                                <Zap size={18} />
                                <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-main)' }}>Pipeline Speed & Specs</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-cyan)', fontFamily: 'var(--font-mono)' }}>38s</div>
                                    <div style={{ fontSize: '0.725rem', color: 'var(--text-dim)' }}>Avg Build & Sync</div>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-mono)' }}>300+</div>
                                    <div style={{ fontSize: '0.725rem', color: 'var(--text-dim)' }}>Global Edge Nodes</div>
                                </div>
                            </div>
                        </div>
                        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            <span>Framework: <strong>Vite 6 + React 19</strong></span>
                            <button onClick={onOpenYaml} style={{ background: 'none', border: 'none', color: 'var(--color-cyan)', cursor: 'pointer', fontSize: '0.78rem', textDecoration: 'underline' }}>View YAML</button>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
