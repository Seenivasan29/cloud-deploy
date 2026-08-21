import React, { useState } from 'react';
import { X, Copy, Check, Terminal, FileCode, ExternalLink } from 'lucide-react';

export default function WorkflowModal({ isOpen, onClose }) {
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const yamlContent = `name: CloudDeploy CI/CD Static Pipeline

on:
  push:
    branches:
      - main
      - staging
  pull_request:
    branches:
      - main
      - staging

jobs:
  build-and-deploy:
    name: Build React + Vite and Deploy to AWS S3 / CloudFront
    runs-on: ubuntu-latest

    steps:
      - name: 1. Checkout Repository Source Code
        uses: actions/checkout@v4

      - name: 2. Setup Node.js 20 Environment
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: 3. Install Project Dependencies
        run: npm ci

      - name: 4. Run ESLint Code Quality Verification
        run: npm run lint --if-present

      - name: 5. Compile Vite Static Production Bundle
        run: npm run build

      - name: 6. Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: \${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: 7. Determine Target S3 Bucket & Distribution
        id: env-config
        run: |
          if [ "\${{ github.ref }}" = "refs/heads/main" ]; then
            echo "bucket=clouddeploy-prod-app" >> $GITHUB_OUTPUT
            echo "dist_id=E3V9XYZ10842AK" >> $GITHUB_OUTPUT
          else
            echo "bucket=clouddeploy-staging-app" >> $GITHUB_OUTPUT
            echo "dist_id=E1A8ABC99211ST" >> $GITHUB_OUTPUT
          fi

      - name: 8. Synchronize Build Artifacts to S3
        run: |
          aws s3 sync ./dist s3://\${{ steps.env-config.outputs.bucket }} \\
            --delete \\
            --cache-control "public, max-age=31536000, immutable" \\
            --exclude "index.html"
          
          aws s3 cp ./dist/index.html s3://\${{ steps.env-config.outputs.bucket }}/index.html \\
            --cache-control "public, max-age=0, must-revalidate"

      - name: 9. Purge CloudFront Global CDN Cache
        run: |
          aws cloudfront create-invalidation \\
            --distribution-id \${{ steps.env-config.outputs.dist_id }} \\
            --paths "/*"`;

    const handleCopy = () => {
        navigator.clipboard.writeText(yamlContent);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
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
                maxWidth: '820px',
                width: '100%',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
            }}>

                {/* Header */}
                <div style={{
                    padding: '18px 24px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(255, 255, 255, 0.02)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileCode size={20} style={{ color: 'var(--color-cyan)' }} />
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>
                                .github/workflows/deploy.yml
                            </h3>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                Production-Ready GitHub Actions Workflow Spec
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <button
                            onClick={handleCopy}
                            className="btn-outline-cyan"
                            style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                        >
                            {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy YAML</>}
                        </button>
                        <button
                            onClick={onClose}
                            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Code Content */}
                <div className="terminal-body" style={{ maxHeight: '460px', overflowY: 'auto', background: 'var(--bg-code)' }}>
                    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.825rem', color: '#a7f3d0', lineHeight: 1.5 }}>
                        {yamlContent}
                    </pre>
                </div>

            </div>
        </div>
    );
}
