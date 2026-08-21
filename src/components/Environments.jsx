import React from 'react';
import {
    GitBranch,
    Globe,
    ShieldCheck,
    CheckCircle,
    Clock,
    ExternalLink,
    RefreshCcw,
    Layers,
    Check,
    X,
    Server,
    Zap
} from 'lucide-react';

export default function Environments() {
    const envs = [
        {
            name: 'Production Environment',
            badge: 'main branch',
            badgeType: 'main',
            status: 'Live & Operational',
            statusColor: 'var(--color-emerald)',
            url: 'https://clouddeploy.io',
            bucket: 's3://clouddeploy-prod-app',
            cdn: 'CloudFront E3V9XYZ10842AK',
            dns: 'Cloudflare Proxied (TLS 1.3)',
            autoRollback: 'Enabled (Automatic on 5xx spike)',
            buildTrigger: 'Push or Merge PR to main',
            cacheTTL: '31,536,000s (Static hashed assets)',
            features: [
                'Zero-Downtime Atomic Deployment',
                'Global CloudFront CDN Caching',
                'Cloudflare Edge WAF Protection',
                'Automated S3 Bucket Object Sync',
                'Strict Content-Security-Policy'
            ]
        },
        {
            name: 'Staging Environment',
            badge: 'staging branch',
            badgeType: 'staging',
            status: 'Continuous Integration',
            statusColor: '#fbbf24',
            url: 'https://staging.clouddeploy.io',
            bucket: 's3://clouddeploy-staging-app',
            cdn: 'CloudFront E1A8ABC99211ST',
            dns: 'Cloudflare Staging Subdomain',
            autoRollback: 'Enabled (PR Test Isolation)',
            buildTrigger: 'Push or Merge PR to staging',
            cacheTTL: '0s (Bypass CDN for instant verification)',
            features: [
                'Automated Pull-Request Preview',
                'ESLint & Unit Test Verification',
                'Staging S3 Bucket Isolation',
                'Pre-release Integration Testing',
                'Instant Rollback Support'
            ]
        }
    ];

    return (
        <section id="environments" style={{ padding: '80px 0', background: 'rgba(0, 0, 0, 0.3)' }}>
            <div className="container">

                {/* Header */}
                <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 50px auto' }}>
                    <div style={{
                        color: 'var(--color-cyan)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                    }}>
                        Environment Architecture
                    </div>
                    <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '16px' }}>
                        Production vs Staging Environments
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                        CloudDeploy enforces strict git-branch-to-cloud-environment mapping to ensure zero-risk code promotions.
                    </p>
                </div>

                {/* Side by Side Environment Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '28px',
                    marginBottom: '50px'
                }}>
                    {envs.map((env, idx) => (
                        <div
                            key={idx}
                            className="glass-panel glass-panel-glow"
                            style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                        >
                            <div>
                                {/* Header Badge */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <span className={`branch-badge ${env.badgeType}`}>
                                        <GitBranch size={14} /> {env.badge}
                                    </span>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: env.statusColor, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span className={`pulse-dot ${env.badgeType === 'main' ? 'emerald' : 'amber'}`}></span>
                                        {env.status}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>
                                    {env.name}
                                </h3>

                                {/* Specs List */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem', marginBottom: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                                        <span style={{ color: 'var(--text-dim)' }}>Endpoint:</span>
                                        <span style={{ color: 'var(--color-cyan)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{env.url}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                                        <span style={{ color: 'var(--text-dim)' }}>AWS S3 Target:</span>
                                        <span style={{ color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>{env.bucket}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                                        <span style={{ color: 'var(--text-dim)' }}>CDN Distribution:</span>
                                        <span style={{ color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>{env.cdn}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                                        <span style={{ color: 'var(--text-dim)' }}>Trigger Event:</span>
                                        <span style={{ color: 'var(--text-main)' }}>{env.buildTrigger}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '4px' }}>
                                        <span style={{ color: 'var(--text-dim)' }}>Cache Control:</span>
                                        <span style={{ color: 'var(--text-main)' }}>{env.cacheTTL}</span>
                                    </div>
                                </div>

                                {/* Feature Checklist */}
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '10px' }}>Included Policies</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {env.features.map((feat, fIdx) => (
                                            <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: 'var(--text-main)' }}>
                                                <Check size={14} style={{ color: env.statusColor, flexShrink: 0 }} />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <a
                                    href={env.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-secondary"
                                    style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}
                                >
                                    Visit Environment <ExternalLink size={14} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
