import React, { useState } from 'react';
import {
    GitCommit,
    Terminal,
    UploadCloud,
    RefreshCw,
    Globe,
    ArrowRight,
    CheckCircle,
    Play,
    Copy,
    Clock,
    Layers
} from 'lucide-react';

export default function DeploymentFlow({ onOpenSimulator }) {
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            stepNumber: 1,
            title: 'Git Push Event',
            subtitle: 'Branch Trigger',
            icon: <GitCommit size={24} style={{ color: 'var(--color-cyan)' }} />,
            branch: 'main / staging',
            duration: '0.2s',
            description: 'Developer commits code changes and pushes to main (Production) or staging (Staging) branch on GitHub.',
            terminalHeader: 'Git Commit & Push Event',
            codeSnippet: `$ git add .
$ git commit -m "feat: optimize Vite chunk splitting & edge headers"
$ git push origin main

[main 8f3a9b1] feat: optimize Vite chunk splitting & edge headers
 3 files changed, 48 insertions(+), 12 deletions(-)
 To github.com:clouddeploy/clouddeploy-app.git
   2a1c90e..8f3a9b1  main -> main`
        },
        {
            stepNumber: 2,
            title: 'GitHub Actions Build',
            subtitle: 'CI Runner',
            icon: <Terminal size={24} style={{ color: 'var(--color-purple)' }} />,
            branch: 'Runner: ubuntu-latest',
            duration: '24.5s',
            description: 'GitHub Actions spins up an Ubuntu container, installs Node.js 20, runs ESLint code quality checks, and compiles Vite static output.',
            terminalHeader: 'GitHub Actions Runner Logs',
            codeSnippet: `> clouddeploy@2.4.0 build
> vite build

vite v6.2.0 building for production...
transforming...
✓ 48 modules transformed.
rendering chunks...
dist/index.html                   0.54 kB │ gzip:  0.34 kB
dist/assets/index-B9f1k9Aa.css   18.42 kB │ gzip:  4.12 kB
dist/assets/index-C3x9z10K.js   192.15 kB │ gzip: 58.80 kB
✓ built in 1.48s
✓ ESLint verification: 0 errors, 0 warnings.`
        },
        {
            stepNumber: 3,
            title: 'AWS S3 Bucket Sync',
            subtitle: 'Object Storage',
            icon: <UploadCloud size={24} style={{ color: 'var(--color-emerald)' }} />,
            branch: 's3://clouddeploy-prod',
            duration: '6.1s',
            description: 'The compiled static artifacts inside ./dist are synchronized to the AWS S3 bucket with strict cache-control headers.',
            terminalHeader: 'AWS CLI S3 Sync Output',
            codeSnippet: `$ aws s3 sync ./dist s3://clouddeploy-prod-bucket --delete

upload: dist/assets/index-B9f1k9Aa.css to s3://clouddeploy-prod-bucket/assets/index-B9f1k9Aa.css
upload: dist/assets/index-C3x9z10K.js to s3://clouddeploy-prod-bucket/assets/index-C3x9z10K.js
upload: dist/index.html to s3://clouddeploy-prod-bucket/index.html
s3 sync completed in 5.8s. 3 files uploaded, 0 deleted.`
        },
        {
            stepNumber: 4,
            title: 'CloudFront Invalidation',
            subtitle: 'CDN Global Edge',
            icon: <RefreshCw size={24} style={{ color: 'var(--color-amber)' }} />,
            branch: 'Distribution: E3V9XYZ10842',
            duration: '4.2s',
            description: 'A CloudFront cache invalidation request is submitted to purge edge node cached copies of index.html globally.',
            terminalHeader: 'AWS CloudFront Invalidation Status',
            codeSnippet: `$ aws cloudfront create-invalidation --distribution-id E3V9XYZ10842AK --paths "/*"

{
    "Location": "https://cloudfront.amazonaws.com/2020-05-31/distribution/E3V9XYZ10842AK/invalidation/I29XZ1084A",
    "Invalidation": {
        "Id": "I29XZ1084A",
        "Status": "Completed",
        "CreateTime": "2026-08-21T20:42:00.000Z",
        "Paths": {
            "Quantity": 1,
            "Items": [ "/*" ]
        }
    }
}`
        },
        {
            stepNumber: 5,
            title: 'Cloudflare Edge Resolution',
            subtitle: 'Production Live',
            icon: <Globe size={24} style={{ color: 'var(--color-cyan)' }} />,
            branch: 'https://clouddeploy.io',
            duration: '0.01s',
            description: 'Cloudflare DNS proxies incoming user traffic to CloudFront with TLS 1.3 encryption and DDoS protection.',
            terminalHeader: 'Cloudflare Edge Traffic Verification',
            codeSnippet: `$ curl -I https://clouddeploy.io

HTTP/2 200 
date: Fri, 21 Aug 2026 20:42:05 GMT
content-type: text/html; charset=UTF-8
cache-control: public, max-age=0, must-revalidate
cf-ray: 8b1f9e208c1092a-SJC
cf-cache-status: HIT
server: cloudflare
strict-transport-security: max-age=31536000; includeSubDomains`
        }
    ];

    return (
        <section id="deployment-flow" style={{ padding: '80px 0', position: 'relative' }}>
            <div className="container">

                {/* Header */}
                <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 50px auto' }}>
                    <div style={{
                        color: 'var(--color-emerald)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                    }}>
                        Automated CI/CD Workflow
                    </div>
                    <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '16px' }}>
                        5-Step Continuous Deployment Pipeline
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                        Click on any pipeline phase below to inspect real-time log outputs, AWS CLI execution specs, and edge CDN cache headers.
                    </p>
                </div>

                {/* Pipeline Step Navigator Bar */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '12px',
                    marginBottom: '32px'
                }}>
                    {steps.map((s, index) => {
                        const isSelected = activeStep === index;
                        return (
                            <div
                                key={s.stepNumber}
                                onClick={() => setActiveStep(index)}
                                style={{
                                    background: isSelected ? 'rgba(0, 240, 255, 0.12)' : 'rgba(17, 24, 39, 0.6)',
                                    border: isSelected ? '1px solid var(--color-cyan)' : '1px solid rgba(255, 255, 255, 0.08)',
                                    padding: '16px',
                                    borderRadius: '14px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    boxShadow: isSelected ? '0 0 20px rgba(0, 240, 255, 0.2)' : 'none'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        fontFamily: 'var(--font-mono)',
                                        fontWeight: 700,
                                        color: isSelected ? 'var(--color-cyan)' : 'var(--text-dim)'
                                    }}>
                                        STEP 0{s.stepNumber}
                                    </span>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Clock size={11} /> {s.duration}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    {s.icon}
                                    <span style={{ fontSize: '0.925rem', fontWeight: 700, color: isSelected ? '#ffffff' : 'var(--text-muted)' }}>
                                        {s.title}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                    {s.subtitle}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Selected Step Detail Panel & Interactive Terminal Window */}
                <div className="glass-panel glass-panel-glow" style={{ padding: '32px', borderRadius: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>

                        {/* Step Detail Meta */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <span className="tech-badge" style={{ color: 'var(--color-cyan)', borderColor: 'rgba(0, 240, 255, 0.3)' }}>
                                    Phase 0{steps[activeStep].stepNumber} of 05
                                </span>
                                <span className="branch-badge main" style={{ fontSize: '0.75rem' }}>
                                    {steps[activeStep].branch}
                                </span>
                            </div>

                            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '12px', color: '#ffffff' }}>
                                {steps[activeStep].title}
                            </h3>

                            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '24px' }}>
                                {steps[activeStep].description}
                            </p>

                            <div style={{
                                background: 'rgba(255,255,255,0.03)',
                                padding: '16px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.06)',
                                marginBottom: '24px'
                            }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '6px' }}>Execution Time Breakdown</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-emerald)', fontFamily: 'var(--font-mono)' }}>
                                    {steps[activeStep].duration} (Completed)
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={onOpenSimulator} className="btn-primary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
                                    <Play size={14} /> Run Full Pipeline Test
                                </button>
                            </div>
                        </div>

                        {/* Simulated Live Terminal View */}
                        <div>
                            <div className="terminal-window">
                                <div className="terminal-header">
                                    <div className="terminal-dots">
                                        <span className="terminal-dot dot-red"></span>
                                        <span className="terminal-dot dot-yellow"></span>
                                        <span className="terminal-dot dot-green"></span>
                                    </div>
                                    <div className="terminal-title">{steps[activeStep].terminalHeader}</div>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(steps[activeStep].codeSnippet);
                                            alert('Terminal output copied!');
                                        }}
                                        style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}
                                    >
                                        <Copy size={12} /> Copy
                                    </button>
                                </div>
                                <div className="terminal-body" style={{ minHeight: '220px' }}>
                                    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.825rem', lineHeight: 1.6, color: '#38bdf8' }}>
                                        {steps[activeStep].codeSnippet}
                                    </pre>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
