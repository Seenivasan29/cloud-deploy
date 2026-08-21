import React, { useState, useEffect } from 'react';
import {
    X,
    Play,
    CheckCircle,
    GitBranch,
    Terminal,
    Sparkles,
    RefreshCw,
    Clock,
    CheckCircle2,
    Copy,
    AlertCircle
} from 'lucide-react';

export default function SimulatorModal({ isOpen, onClose }) {
    const [branch, setBranch] = useState('main');
    const [commitMsg, setCommitMsg] = useState('feat: deploy static vite bundle with cloudfront invalidation');
    const [status, setStatus] = useState('idle'); // idle | running | success
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);

    if (!isOpen) return null;

    const simulationSteps = [
        { name: 'Initializing Runner', detail: 'Spinning up GitHub Actions ubuntu-latest environment...', duration: 800 },
        { name: 'Git Checkout & Node 20 Setup', detail: 'Checking out commit 8f3a9b1... Setting up Node.js v20.11.0', duration: 1000 },
        { name: 'Installing Dependencies', detail: 'Running npm ci (clean install) - 25 packages audited in 0.8s', duration: 1200 },
        { name: 'Executing Vite Production Build', detail: 'vite v6.2.0 building for production... ✓ 48 modules transformed. Output: ./dist', duration: 1500 },
        { name: 'AWS S3 Bucket Synchronization', detail: `Uploading ./dist to s3://clouddeploy-${branch === 'main' ? 'prod' : 'staging'}-bucket with cache-control headers...`, duration: 1400 },
        { name: 'CloudFront CDN Cache Purge', detail: 'Submitting invalidation request /* to distribution E3V9XYZ10842AK...', duration: 1100 },
        { name: 'Cloudflare DNS Edge Verification', detail: 'DNS resolution verified. HTTPS TLS 1.3 Active. Zero Downtime Release Complete! 🚀', duration: 800 }
    ];

    const handleStartSimulation = () => {
        setStatus('running');
        setCurrentStepIndex(0);
        setLogs([`[00:00] Triggering pipeline build for branch '${branch}'...`]);
        setProgress(0);

        let step = 0;
        const runStep = () => {
            if (step < simulationSteps.length) {
                const stepInfo = simulationSteps[step];
                setCurrentStepIndex(step);
                setLogs(prev => [
                    ...prev,
                    `[00:0${step + 1}] ✓ ${stepInfo.name}: ${stepInfo.detail}`
                ]);
                setProgress(Math.round(((step + 1) / simulationSteps.length) * 100));
                step++;
                setTimeout(runStep, stepInfo.duration);
            } else {
                setStatus('success');
                setLogs(prev => [
                    ...prev,
                    `---------------------------------------------------------`,
                    `SUCCESS: Pipeline completed in 6.8 seconds! Website updated at https://${branch === 'main' ? 'clouddeploy.io' : 'staging.clouddeploy.io'}`
                ]);
            }
        };

        setTimeout(runStep, 600);
    };

    const handleReset = () => {
        setStatus('idle');
        setCurrentStepIndex(0);
        setLogs([]);
        setProgress(0);
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3000,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="glass-panel glass-panel-glow" style={{
                maxWidth: '750px',
                width: '100%',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
            }}>

                {/* Modal Header */}
                <div style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(255, 255, 255, 0.02)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
                            <Play size={18} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>
                                Live CI/CD Pipeline Simulator
                            </h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                Simulate GitHub Actions trigger to AWS S3 & CloudFront
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            padding: '6px'
                        }}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Modal Body */}
                <div style={{ padding: '24px' }}>

                    {/* Controls Form */}
                    {status === 'idle' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                                    Select Target Branch Environment:
                                </label>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        type="button"
                                        onClick={() => setBranch('main')}
                                        style={{
                                            flex: 1,
                                            padding: '12px',
                                            borderRadius: '10px',
                                            background: branch === 'main' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.03)',
                                            border: branch === 'main' ? '1px solid var(--color-emerald)' : '1px solid var(--border-color)',
                                            color: branch === 'main' ? '#34d399' : 'var(--text-muted)',
                                            fontWeight: 600,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}
                                    >
                                        <GitBranch size={16} /> main (Production)
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setBranch('staging')}
                                        style={{
                                            flex: 1,
                                            padding: '12px',
                                            borderRadius: '10px',
                                            background: branch === 'staging' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.03)',
                                            border: branch === 'staging' ? '1px solid var(--color-amber)' : '1px solid var(--border-color)',
                                            color: branch === 'staging' ? '#fbbf24' : 'var(--text-muted)',
                                            fontWeight: 600,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}
                                    >
                                        <GitBranch size={16} /> staging (Staging)
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                                    Simulated Commit Message:
                                </label>
                                <input
                                    type="text"
                                    value={commitMsg}
                                    onChange={(e) => setCommitMsg(e.target.value)}
                                    style={{
                                        width: '100%',
                                        background: 'var(--bg-code)',
                                        border: '1px solid rgba(255, 255, 255, 0.12)',
                                        padding: '12px 16px',
                                        borderRadius: '10px',
                                        color: '#ffffff',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.875rem'
                                    }}
                                />
                            </div>

                            <div style={{
                                background: 'rgba(0, 240, 255, 0.05)',
                                border: '1px solid rgba(0, 240, 255, 0.2)',
                                padding: '14px',
                                borderRadius: '10px',
                                fontSize: '0.825rem',
                                color: 'var(--text-muted)',
                                lineHeight: 1.5
                            }}>
                                ℹ️ Clicking <strong>"Trigger Deployment"</strong> will simulate real-time GitHub Actions compilation, S3 asset synchronization, and CloudFront cache invalidation.
                            </div>

                            <button
                                onClick={handleStartSimulation}
                                className="btn-primary"
                                style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem' }}
                            >
                                <Play size={18} /> Trigger Deployment Pipeline
                            </button>

                        </div>
                    )}

                    {/* Running & Success Console View */}
                    {(status === 'running' || status === 'success') && (
                        <div>
                            {/* Progress Bar */}
                            <div style={{ marginBottom: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                                    <span>{status === 'running' ? `Building Step ${currentStepIndex + 1} of ${simulationSteps.length}...` : 'Pipeline Executed Successfully'}</span>
                                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)', fontWeight: 700 }}>{progress}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${progress}%`,
                                        height: '100%',
                                        background: status === 'success' ? 'var(--color-emerald)' : 'linear-gradient(90deg, var(--color-cyan), var(--color-purple))',
                                        transition: 'width 0.4s ease'
                                    }} />
                                </div>
                            </div>

                            {/* Terminal View */}
                            <div className="terminal-window" style={{ marginBottom: '20px' }}>
                                <div className="terminal-header">
                                    <div className="terminal-dots">
                                        <span className="terminal-dot dot-red"></span>
                                        <span className="terminal-dot dot-yellow"></span>
                                        <span className="terminal-dot dot-green"></span>
                                    </div>
                                    <div className="terminal-title">Runner Output — branch: {branch}</div>
                                </div>
                                <div className="terminal-body" style={{ minHeight: '220px', maxHeight: '280px', overflowY: 'auto' }}>
                                    {logs.map((line, lIdx) => (
                                        <div key={lIdx} style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            marginBottom: '4px',
                                            color: line.includes('SUCCESS') ? 'var(--color-emerald)' : line.includes('✓') ? '#38bdf8' : 'var(--text-muted)'
                                        }}>
                                            {line}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {status === 'success' && (
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        onClick={handleReset}
                                        className="btn-secondary"
                                        style={{ flex: 1, justifyContent: 'center' }}
                                    >
                                        <RefreshCw size={14} /> Run Another Test
                                    </button>
                                    <button
                                        onClick={onClose}
                                        className="btn-primary"
                                        style={{ flex: 1, justifyContent: 'center' }}
                                    >
                                        <CheckCircle size={14} /> Done
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
