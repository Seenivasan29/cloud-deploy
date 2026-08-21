import React, { useState } from 'react';
import {
    Code2,
    Zap,
    Workflow,
    Database,
    Cloud,
    Shield,
    ExternalLink,
    Sliders,
    CheckCircle,
    Copy,
    Terminal
} from 'lucide-react';

export default function TechStack() {
    const [filter, setFilter] = useState('all');
    const [selectedTech, setSelectedTech] = useState(null);

    const technologies = [
        {
            id: 'react',
            name: 'React 19',
            category: 'frontend',
            role: 'UI Framework & Components',
            color: '#00f0ff',
            icon: <Code2 size={28} color="#00f0ff" />,
            description: 'Declarative component architecture powering interactive, responsive UI interfaces with instant updates.',
            specs: [
                'Component Modular Architecture',
                'Hooks & State Management',
                'Virtual DOM Rendering',
                'Zero Runtime SSR Overhead'
            ],
            configSnippet: `// package.json dependency
"dependencies": {
  "react": "^19.0.0",
  "react-dom": "^19.0.0"
}`
        },
        {
            id: 'vite',
            name: 'Vite 6',
            category: 'frontend',
            role: 'Build Tool & Development Server',
            color: '#bd34fe',
            icon: <Zap size={28} color="#bd34fe" />,
            description: 'Ultra-fast build engine providing lightning-fast HMR and optimized Rollup production asset bundle output.',
            specs: [
                'Sub-second Hot Module Replacement',
                'ESBuild Pre-bundling',
                'Asset Hashing & Tree Shaking',
                'Optimized Static Chunking'
            ],
            configSnippet: `// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})`
        },
        {
            id: 'github-actions',
            name: 'GitHub Actions',
            category: 'cicd',
            role: 'Automated CI/CD Workflow Engine',
            color: '#2ea44f',
            icon: <Workflow size={28} color="#2ea44f" />,
            description: 'Orchestrates automated code checkout, node environment setup, dependency caching, static site compilation, and cloud synchronization.',
            specs: [
                'Event Triggers (push, pull_request)',
                'Node.js 20.x Matrix Build',
                'AWS Credentials Secret Store',
                'Cache Node Modules Keying'
            ],
            configSnippet: `name: Deploy CloudDeploy Site
on:
  push:
    branches: [ main, staging ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build`
        },
        {
            id: 'aws-s3',
            name: 'AWS S3',
            category: 'cloud',
            role: 'Static Bucket Hosting Storage',
            color: '#ff9900',
            icon: <Database size={28} color="#ff9900" />,
            description: 'High-durability cloud object storage configured for public static website hosting and artifact deployment targets.',
            specs: [
                '99.999999999% Data Durability',
                'Static Website Endpoint Enablement',
                'Atomic Deployment Syncing',
                'Restricted Direct Public Bucket Policy'
            ],
            configSnippet: `# AWS CLI S3 Sync Command
aws s3 sync ./dist s3://clouddeploy-prod-bucket \\
  --delete \\
  --cache-control "public, max-age=31536000, immutable" \\
  --exclude "index.html"`
        },
        {
            id: 'aws-cloudfront',
            name: 'AWS CloudFront',
            category: 'cloud',
            role: 'Global Content Delivery Network',
            color: '#ff5252',
            icon: <Cloud size={28} color="#ff5252" />,
            description: 'Global distribution network that caches static site assets at 300+ edge locations worldwide for instant response times.',
            specs: [
                'Brotli & Gzip Compression',
                'Instant Cache Invalidation API',
                'ACM TLS/SSL Certificate Termination',
                'Custom HTTP Security Headers'
            ],
            configSnippet: `# AWS CloudFront Invalidation Command
aws cloudfront create-invalidation \\
  --distribution-id E3V9XYZ10842AK \\
  --paths "/*"`
        },
        {
            id: 'cloudflare',
            name: 'Cloudflare',
            category: 'cloud',
            role: 'DNS & Edge Protection Layer',
            color: '#f38020',
            icon: <Shield size={28} color="#f38020" />,
            description: 'Provides enterprise DNS resolution, DDoS mitigation, HTTP/3 protocol support, and global edge routing.',
            specs: [
                'Ultra-fast DNS Resolution',
                'Automatic TLS 1.3 Encryption',
                'DDoS & Bot Mitigation',
                'Global Edge Caching Rules'
            ],
            configSnippet: `# Cloudflare CNAME DNS Record Config
Type: CNAME
Name: clouddeploy.io
Target: d111111abcdef8.cloudfront.net
Proxy Status: Proxied (Orange Cloud)
TTL: Auto`
        }
    ];

    const filteredTechs = filter === 'all'
        ? technologies
        : technologies.filter(t => t.category === filter);

    return (
        <section id="tech-stack" style={{ padding: '80px 0', background: 'rgba(0, 0, 0, 0.2)' }}>
            <div className="container">

                {/* Header */}
                <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
                    <div style={{
                        color: 'var(--color-purple)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                    }}>
                        Technology Stack
                    </div>
                    <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '16px' }}>
                        Powered by Industry-Standard DevOps Tools
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                        Every layer of CloudDeploy is crafted using top-tier technologies for optimal build speeds,
                        resilient hosting, and seamless continuous integration.
                    </p>
                </div>

                {/* Filter Tab Selector */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
                    {[
                        { id: 'all', label: 'All Technologies' },
                        { id: 'frontend', label: 'Frontend & Build' },
                        { id: 'cicd', label: 'Automation & CI/CD' },
                        { id: 'cloud', label: 'Cloud & CDN' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setFilter(tab.id)}
                            style={{
                                background: filter === tab.id ? 'rgba(0, 240, 255, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                                color: filter === tab.id ? 'var(--color-cyan)' : 'var(--text-muted)',
                                border: filter === tab.id ? '1px solid rgba(0, 240, 255, 0.4)' : '1px solid var(--border-color)',
                                padding: '8px 18px',
                                borderRadius: '20px',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'var(--transition-fast)'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tech Cards Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                    gap: '24px'
                }}>
                    {filteredTechs.map((tech) => (
                        <div
                            key={tech.id}
                            className="glass-panel"
                            style={{
                                padding: '28px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative'
                            }}
                        >
                            <div>
                                {/* Tech Top Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <div style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: '14px',
                                        background: `${tech.color}15`,
                                        border: `1px solid ${tech.color}40`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {tech.icon}
                                    </div>
                                    <span className="tech-badge" style={{ color: tech.color, borderColor: `${tech.color}35`, background: `${tech.color}10` }}>
                                        {tech.role}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                                    {tech.name}
                                </h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
                                    {tech.description}
                                </p>

                                {/* Specs Bullets */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                                    {tech.specs.map((spec, sIdx) => (
                                        <div key={sIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
                                            <CheckCircle size={14} style={{ color: tech.color, flexShrink: 0 }} />
                                            <span>{spec}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action: View Code Config */}
                            <button
                                onClick={() => setSelectedTech(tech)}
                                className="btn-secondary"
                                style={{
                                    width: '100%',
                                    justifyContent: 'center',
                                    fontSize: '0.85rem',
                                    borderColor: `${tech.color}30`
                                }}
                            >
                                <Terminal size={14} /> View Configuration Snippet
                            </button>

                        </div>
                    ))}
                </div>

            </div>

            {/* Tech Code Config Modal */}
            {selectedTech && (
                <div style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 2000,
                    background: 'rgba(0,0,0,0.85)',
                    backdropFilter: 'blur(12px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px'
                }}>
                    <div className="terminal-window" style={{ maxWidth: '650px', width: '100%' }}>
                        <div className="terminal-header">
                            <div className="terminal-dots">
                                <span className="terminal-dot dot-red"></span>
                                <span className="terminal-dot dot-yellow"></span>
                                <span className="terminal-dot dot-green"></span>
                            </div>
                            <div className="terminal-title">{selectedTech.name} Configuration Spec</div>
                            <button
                                onClick={() => setSelectedTech(null)}
                                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}
                            >
                                ✕ Close
                            </button>
                        </div>
                        <div className="terminal-body" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#67e8f9' }}>
                                {selectedTech.configSnippet}
                            </pre>
                        </div>
                        <div style={{ padding: '12px 16px', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>Target Role: {selectedTech.role}</span>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(selectedTech.configSnippet);
                                    alert('Snippet copied to clipboard!');
                                }}
                                className="btn-outline-cyan"
                                style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                            >
                                <Copy size={12} /> Copy Code
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}
