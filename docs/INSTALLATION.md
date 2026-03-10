# Installation Guide

## Prerequisites

Before installing PS-CRM, ensure you have the following:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v10.0.0 or higher (included with Node.js)
- **PostgreSQL**: v14 or higher ([Download](https://www.postgresql.org/download/))
- **Git**: v2.40.0 or higher ([Download](https://git-scm.com/downloads))

## Local Development Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/smart-public-service-crm.git
cd smart-public-service-crm
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your local configuration:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/ps_crm_dev
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10

# Next.js Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Email Configuration (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password
SMTP_FROM=noreply@ps-crm.dev

# SMS Configuration (Twilio example)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# AI/NLP Configuration
AI_SERVICE_API_KEY=your_ai_service_api_key
AI_SERVICE_URL=https://api.example.com/ai

# Admin Configuration
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_this_password

# File Upload
MAX_FILE_SIZE=5242880  # 5MB in bytes
UPLOAD_DIR=./public/uploads
```

### Step 4: Set Up PostgreSQL Database

1. **Create a new database:**

```bash
# Using psql
psql -U postgres
CREATE DATABASE ps_crm_dev;
\q
```

Or using PostgreSQL GUI (pgAdmin).

2. **Run database migrations:**

```bash
npm run db:migrate
```

3. **Seed sample data (optional):**

```bash
npm run db:seed
```

### Step 5: Start Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Docker Setup (Optional)

### Using Docker Compose

1. **Build and start containers:**

```bash
docker-compose up -d
```

2. **Access the application:**

- Frontend: http://localhost:3000
- PostgreSQL: localhost:5432

3. **Stop containers:**

```bash
docker-compose down
```

### Docker Compose File Structure

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@db:5432/ps_crm_dev
    depends_on:
      - db

  db:
    image: postgres:14
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: ps_crm_dev
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## Deployment to Vercel

### Prerequisites
- Vercel account ([Sign up](https://vercel.com))
- GitHub repository pushed

### Deployment Steps

1. **Connect your repository to Vercel:**

```bash
npm i -g vercel
vercel link
```

2. **Set environment variables in Vercel:**

Go to Vercel Dashboard → Project Settings → Environment Variables and add:

```
DATABASE_URL=your_production_database_url
JWT_SECRET=your_production_jwt_secret
SMTP_HOST=...
SMTP_USER=...
SMTP_PASS=...
# ... other production environment variables
```

3. **Deploy:**

```bash
vercel --prod
```

Or use GitHub integration for automatic deployments.

## Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run dev:debug       # Start with debug mode

# Building
npm run build           # Create production build

# Running
npm start               # Start production server

# Linting & Code Quality
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript type checking

# Database
npm run db:migrate      # Run database migrations
npm run db:seed         # Load sample data
npm run db:rollback     # Rollback migrations

# Testing (when available)
npm run test            # Run unit tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Generate coverage report
```

## Database Initialization

### Create Tables

The database migration will automatically create:

- `users` - User accounts
- `complaints` - Complaint records
- `departments` - Government departments
- `assignments` - Task assignments
- `notifications` - Notification logs
- `analytics_logs` - Analytics data
- `audit_logs` - System audit logs

### Troubleshooting Database Issues

**Problem**: "ECONNREFUSED" when connecting to database

Solution:
```bash
# Check if PostgreSQL is running
psql -U postgres -d postgres

# If not running, start PostgreSQL
# macOS
brew services start postgresql

# Windows (using services)
# Or using PostgreSQL installer service control

# Linux
sudo systemctl start postgresql
```

**Problem**: Database already exists

Solution:
```bash
# Drop and recreate
dropdb ps_crm_dev
createdb ps_crm_dev
npm run db:migrate
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# macOS/Linux: Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3001 npm run dev
```

### CORS Errors

Ensure `NEXT_PUBLIC_API_URL` is correctly configured in `.env.local`

### Environment Variables Not Loading

```bash
# Verify .env.local exists in root directory
ls -la .env.local

# Clear Next.js cache
rm -rf .next
npm run dev
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance Tips

1. **Development Mode Optimization:**

```bash
# Use faster build tool
npm run dev
```

2. **Production Build:**

```bash
npm run build
npm start
```

3. **Database Connection Pool:**

Adjust in `.env.local`:
```env
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=20
```

## Security Checklist

- [ ] Change `JWT_SECRET` in production
- [ ] Use strong `ADMIN_PASSWORD`
- [ ] Enable HTTPS in production
- [ ] Set up proper CORS headers
- [ ] Use environment variables for sensitive data
- [ ] Enable database encryption
- [ ] Set up regular backups
- [ ] Configure firewall rules

## Next Steps

- Read [API Documentation](API.md)
- Check [Architecture Guide](ARCHITECTURE.md)
- Review [Contributing Guidelines](../CONTRIBUTING.md)

---

For additional help, open an issue or reach out to support@ps-crm.dev
