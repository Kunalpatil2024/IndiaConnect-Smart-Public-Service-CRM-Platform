# Deployment Guide

## Prerequisites

- All dependencies installed (`npm install`)
- Environment variables configured
- Database set up and migrated
- Tests passing locally

## Deployment Platforms

## 1. Vercel Deployment (Recommended)

Vercel is the optimal platform for Next.js applications and is recommended for PS-CRM.

### Setup

1. **Create Vercel Account** (if not already done)
   - Visit https://vercel.com
   - Sign up with GitHub

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```

### Deployment Steps

1. **Link Project to Vercel**
   ```bash
   vercel link
   ```

2. **Set Production Environment Variables**

   Via CLI:
   ```bash
   vercel env add DATABASE_URL
   vercel env add JWT_SECRET
   vercel env add SMTP_HOST
   # ... add all required variables
   ```

   Or via Dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.example`

3. **Deploy to Production**
   ```bash
   vercel --prod
   ```

4. **View Deployment**
   ```bash
   vercel list deployments
   ```

### Automatic Deployments with GitHub Integration

1. **Connect GitHub Repository**
   - Go to Vercel Dashboard
   - Click "New Project"
   - Select Git repository
   - Authorize Vercel to access GitHub

2. **Configure Build Settings**
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `npm run build`
   - Output Directory: `.next`

3. **Set Environment Variables in Dashboard**
   - Project Settings → Environment Variables
   - Add all required variables

4. **Enable Auto-Deployment**
   - Automatic deployments on push to main branch
   - Preview deployments on pull requests

### Vercel Production Configuration

In `vercel.json`:
```json
{
  "env": {
    "DATABASE_URL": "@database_url",
    "JWT_SECRET": "@jwt_secret",
    "SMTP_HOST": "@smtp_host",
    "SMTP_USER": "@smtp_user",
    "SMTP_PASS": "@smtp_pass"
  },
  "regions": ["iad1"],
  "functions": {
    "src/pages/api/**": {
      "memory": 1024,
      "maxDuration": 60
    }
  }
}
```

## 2. Docker & Container Deployment

### Create Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
```

### Create .dockerignore

```
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.next
.vercel
dist
```

### Build & Run Locally

```bash
# Build image
docker build -t ps-crm:latest .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=postgresql://... \
  -e JWT_SECRET=... \
  ps-crm:latest
```

### Push to Container Registry

```bash
# Tag image for Docker Hub
docker tag ps-crm:latest yourusername/ps-crm:latest

# Login to Docker Hub
docker login

# Push to registry
docker push yourusername/ps-crm:latest
```

## 3. AWS Deployment

### Option A: AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Select your GitHub repository
   - Choose branch to deploy

2. **Configure Build Settings**
   ```yaml
   version: 1
   backend:
     phases:
       build:
         commands:
           - npm ci
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Set Environment Variables**
   - App Settings → Environment variables
   - Add DATABASE_URL, JWT_SECRET, etc.

4. **Deploy**
   - Save and deploy

### Option B: AWS EC2

1. **Launch EC2 Instance**
   - Choose Ubuntu 22.04 LTS
   - t3.medium or larger for production
   - Configure security groups

2. **SSH into Instance**
   ```bash
   ssh -i <key-pair>.pem ubuntu@<instance-ip>
   ```

3. **Install Dependencies**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs npm

   # Install PostgreSQL
   sudo apt install -y postgresql postgresql-contrib

   # Install Nginx (reverse proxy)
   sudo apt install -y nginx

   # Install PM2 (process manager)
   sudo npm install -g pm2
   ```

4. **Clone and Setup Application**
   ```bash
   cd /home/ubuntu
   git clone https://github.com/yourusername/smart-public-service-crm.git
   cd smart-public-service-crm
   npm install
   npm run build
   ```

5. **Configure Environment**
   ```bash
   nano .env.production
   # Add production environment variables
   ```

6. **Start Application with PM2**
   ```bash
   pm2 start npm --name "ps-crm" -- start
   pm2 save
   pm2 startup
   ```

7. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable:
   ```bash
   sudo ln -s /etc/nginx/sites-available/ps-crm /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## 4. Google Cloud Platform (GCP)

### Cloud Run Deployment

1. **Create Container Image**
   ```bash
   gcloud builds submit --tag gcr.io/PROJECT_ID/ps-crm
   ```

2. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy ps-crm \
     --image gcr.io/PROJECT_ID/ps-crm \
     --platform managed \
     --region us-central1 \
     --set-env-vars DATABASE_URL=...
   ```

3. **Configure Auto-scaling**
   - Min instances: 1
   - Max instances: 10
   - CPU: 2
   - Memory: 2Gi

## 5. Azure Deployment

### App Service Deployment

1. **Create App Service**
   ```bash
   az group create --name ps-crm-rg --location eastus

   az appservice plan create \
     --name ps-crm-plan \
     --resource-group ps-crm-rg \
     --sku B1 --is-linux
   ```

2. **Deploy from GitHub**
   ```bash
   az webapp create \
     --resource-group ps-crm-rg \
     --plan ps-crm-plan \
     --name ps-crm-app \
     --runtime "NODE|18-lts"
   ```

3. **Configure Environment Variables**
   ```bash
   az webapp config appsettings set \
     --resource-group ps-crm-rg \
     --name ps-crm-app \
     --settings DATABASE_URL=... JWT_SECRET=...
   ```

## Database Deployment

### PostgreSQL Database Setup

#### AWS RDS
```bash
aws rds create-db-instance \
  --db-instance-identifier ps-crm-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username postgres \
  --allocated-storage 20
```

#### GCP Cloud SQL
```bash
gcloud sql instances create ps-crm-db \
  --database-version POSTGRES_14 \
  --tier db-f1-micro \
  --region us-central1
```

#### Azure Database for PostgreSQL
```bash
az postgres server create \
  --resource-group ps-crm-rg \
  --name ps-crm-db \
  --location eastus \
  --admin-user psadmin
```

### Database Migration in Production

```bash
# Connect to production database
DATABASE_URL=<production_url> npm run db:migrate

# Seed with initial data (if needed)
DATABASE_URL=<production_url> npm run db:seed
```

## Monitoring & Logging

### Setup Error Tracking

#### Sentry Integration

1. **Install Sentry**
   ```bash
   npm install @sentry/nextjs
   ```

2. **Configure in next.config.ts**
   ```typescript
   import { withSentryConfig } from "@sentry/nextjs";

   const config = {
     // ... your config
   };

   export default withSentryConfig(config, {
     org: "your-org",
     project: "ps-crm",
   });
   ```

### Logging

Set up structured logging for better debugging:

```typescript
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport:
    process.env.NODE_ENV === 'development'
      ? { target: 'pino-pretty' }
      : undefined,
});

export default logger;
```

## Performance Optimization

### Before Deployment

1. **Build Optimization**
   ```bash
   npm run build
   npm run analyze  # Check bundle size
   ```

2. **Performance Testing**
   ```bash
   npm run test
   npm run lighthouse  # If using Lighthouse CI
   ```

### CDN Configuration

- Vercel: Automatic global CDN
- AWS CloudFront: Link to your S3/origin
- CloudFlare: Add as CNAME

### Caching Headers

Configure in next.config.ts:
```typescript
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=60' },
        ],
      },
    ];
  },
};
```

## Post-Deployment Checklist

- [ ] Test all critical user flows
- [ ] Verify database connectivity
- [ ] Check email/SMS notifications
- [ ] Monitor application logs
- [ ] Test SSL certificate
- [ ] Configure backup strategy
- [ ] Set up monitoring alerts
- [ ] Enable two-factor authentication
- [ ] Review security settings
- [ ] Document deployment procedure

## Rollback Procedure

```bash
# Vercel
vercel rollback

# Docker
docker run -p 3000:3000 ps-crm:previous-tag

# GitHub
git revert <commit-hash>
git push
```

## Continuous Integration/Deployment (CI/CD)

### GitHub Actions Workflow

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        run: vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

---

For additional support, contact: deployment-support@ps-crm.dev
