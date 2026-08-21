# ☁️ CloudDeploy — Modern DevOps CI/CD Static Pipeline

A modern, production-ready DevOps CI/CD demonstration web application built with **React 19**, **Vite 6**, and modern CSS.

Designed to illustrate static site deployment workflows from **Git Push** → **GitHub Actions CI** → **AWS S3 Hosting** → **AWS CloudFront CDN** → **Cloudflare Edge Routing**.

---

## 🛠️ Technology Stack

- **Frontend**: [React 19](https://react.dev/), [Vite 6](https://vitejs.dev/)
- **Icons & Styling**: [Lucide React](https://lucide.dev/), Custom Glassmorphism CSS & Design System
- **CI/CD**: [GitHub Actions](https://github.com/features/actions) (`.github/workflows/deploy.yml`)
- **Cloud Infrastructure**: AWS S3 (Bucket Hosting), AWS CloudFront (Global CDN Cache), Cloudflare (DNS & TLS 1.3 Edge)

---

## 🚀 Environment Topology

| Environment | Branch | Target Endpoint | CDN Caching Policy |
| :--- | :--- | :--- | :--- |
| **Production** | `main` | `https://clouddeploy.io` | AWS CloudFront Global Edge (Immutable static assets) |
| **Staging** | `staging` | `https://staging.clouddeploy.io` | Bypass CDN Cache (Instant PR & Integration verification) |

---

## 💻 Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

3. **Production Build**:
   ```bash
   npm run build
   ```

---

## 📤 Push to GitHub

To push this project to your GitHub repository:

```bash
git remote add origin https://github.com/<your-username>/cloud-deploy.git
git branch -M main
git push -u origin main
```
