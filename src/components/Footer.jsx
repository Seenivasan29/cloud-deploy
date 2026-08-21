import React from 'react';
import { Cloud, GitBranch, Workflow, Shield, Terminal, ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{
            background: 'rgba(5, 7, 13, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '60px 0 30px 0',
            position: 'relative'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '40px',
                    marginBottom: '40px'
                }}>

                    {/* Brand Info */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                            <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                background: 'rgba(0, 240, 255, 0.15)',
                                color: 'var(--color-cyan)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Cloud size={20} />
                            </div>
                            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem', color: '#ffffff' }}>
                                Cloud<span style={{ color: 'var(--color-cyan)' }}>Deploy</span>
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '20px' }}>
                            Modern DevOps CI/CD static website demonstration powered by React 19, Vite 6, GitHub Actions, AWS S3, CloudFront, and Cloudflare.
                        </p>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <span className="branch-badge main" style={{ fontSize: '0.75rem' }}>
                                <GitBranch size={12} /> main: Live
                            </span>
                            <span className="branch-badge staging" style={{ fontSize: '0.75rem' }}>
                                <GitBranch size={12} /> staging: Sync
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}>
                            Pipeline Sections
                        </h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
                            <li><a href="#home" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home & Specs</a></li>
                            <li><a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Architecture Overview</a></li>
                            <li><a href="#tech-stack" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Technology Stack</a></li>
                            <li><a href="#deployment-flow" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Deployment Flow</a></li>
                            <li><a href="#environments" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Branch Environments</a></li>
                        </ul>
                    </div>

                    {/* Core Technologies */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}>
                            Technologies Featured
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {['React 19', 'Vite 6', 'GitHub Actions', 'AWS S3', 'AWS CloudFront', 'Cloudflare Edge'].map((t, idx) => (
                                <span key={idx} className="tech-badge" style={{ fontSize: '0.75rem' }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* System Status Ticker */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}>
                            System Operational Status
                        </h4>
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(16, 185, 129, 0.25)',
                            padding: '14px',
                            borderRadius: '10px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-emerald)', fontWeight: 600, marginBottom: '4px' }}>
                                <span className="pulse-dot emerald"></span> All Systems Operational
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                CDN Edge Latency: 12ms | Build SLA: 99.98%
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom bar */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    paddingTop: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '16px'
                }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                        © {new Date().getFullYear()} CloudDeploy CI/CD Demonstration Project. Simple, Modern & Production-Ready.
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                        Back to Top <ArrowUp size={14} />
                    </button>
                </div>

            </div>
        </footer>
    );
}
