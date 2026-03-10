# Architecture Overview

## System Design

PS-CRM follows a modern, scalable three-tier architecture:

```
┌─────────────────────────────────────────────────────┐
│                 Client Layer                         │
│  (Next.js Frontend - Browser/Mobile)                 │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│              API Layer (Next.js Routes)              │
│  • REST Endpoints                                    │
│  • WebSocket Connections                            │
│  • Authentication & Authorization                   │
└──────────────────┬──────────────────────────────────┘
                   │
      ┌────────────┼────────────┐
      ▼            ▼            ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│ AI/NLP   │  │ Business │  │ External │
│ Service  │  │ Logic    │  │ Services │
│ Layer    │  │ Services │  │ (Email,  │
│          │  │          │  │ SMS)     │
└────┬─────┘  └────┬─────┘  └────┬─────┘
     │             │             │
     └─────────────┼─────────────┘
                   ▼
┌─────────────────────────────────────────────────────┐
│           Data Access Layer (DAO)                    │
│  • Database Queries                                  │
│  • Caching Layer (Redis)                             │
│  • Data Validation                                   │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│             Database Layer                           │
│  • PostgreSQL (Primary Data Store)                  │
│  • Redis (Caching & Real-time Features)            │
│  • File Storage (S3/Cloud Storage)                  │
└─────────────────────────────────────────────────────┘
```

## Project Structure

```
smart-public-service-crm/
├── public/                     # Static files, uploads
│   ├── images/
│   ├── icons/
│   └── uploads/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication pages
│   │   ├── (dashboard)/       # Dashboard pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/
│   │   │   ├── complaints/
│   │   │   ├── analytics/
│   │   │   └── admin/
│   │   ├── components/        # Reusable components
│   │   ├── data/              # Mock data, constants
│   │   ├── types/             # TypeScript interfaces
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   └── lib/                   # Utility functions
│       ├── utils.ts
│       ├── api-client.ts
│       ├── auth.ts
│       └── validators.ts
├── docs/                       # Documentation
├── .github/                    # GitHub templates
├── .env.example               # Environment template
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Components Architecture

### Page Structure

```
Dashboard/
├── Page Component (Container)
├── Layout Component
│   ├── Sidebar Component
│   ├── Header Component
│   └── MainContent Component
│       ├── Cards Component
│       ├── Table Component
│       ├── Charts Component
│       └── Modal Components
```

### Data Flow

```
User Action (Form Submit)
    ↓
Event Handler
    ↓
Validation
    ↓
API Call (fetch/axios)
    ↓
Server Route Handler
    ↓
Business Logic
    ↓
Database Operation
    ↓
Response
    ↓
State Update (useState/Context)
    ↓
Component Re-render
    ↓
UI Update
```

## Key Technologies & Patterns

### Frontend

- **Framework**: Next.js 16 with App Router
- **State Management**: React Hooks + Context API
- **Styling**: Tailwind CSS + CSS Modules
- **Charts**: Chart.js + React ChartJS-2
- **Icons**: Lucide React

### Backend

- **Runtime**: Node.js with Next.js API Routes
- **Language**: TypeScript
- **Authentication**: JWT
- **Database ORM**: Prisma (recommended future upgrade)

### Database

- **Primary**: PostgreSQL 14+
- **Caching**: Redis
- **Schema**: Normalized design with indexes

### External Services

- **Email**: SMTP (Gmail, SendGrid, etc.)
- **SMS**: Twilio, AWS SNS
- **AI/NLP**: TensorFlow.js, spaCy, OpenAI
- **File Storage**: AWS S3, Azure Blob, or local
- **Deployment**: Vercel, AWS, GCP

## Authentication Flow

```
1. User Login
   ├─ Email & Password Submit
   ├─ Server Validation
   ├─ Database Lookup
   └─ Password Verification

2. Token Generation
   ├─ Create JWT Payload
   ├─ Sign with Secret
   └─ Return Token

3. Authenticated Requests
   ├─ Include Token in Header
   ├─ Server Validates Token
   ├─ Extract User Info
   └─ Pass to Route Handler

4. Token Refresh
   ├─ Check Expiration
   ├─ Refresh if Needed
   └─ Update localStorage
```

## AI/NLP Pipeline

```
Complaint Text Input
    ↓
Text Preprocessing
├─ Tokenization
├─ Lowercasing
└─ Removal of special characters
    ↓
Feature Extraction
├─ TF-IDF Vectors
├─ Word Embeddings
└─ Semantic Features
    ↓
Classification Model
├─ Category Prediction
├─ Priority Scoring
└─ Urgency Detection
    ↓
Post-processing
├─ Confidence Scoring
├─ Fallback Handling
└─ Human Review Flag
    ↓
Result (Category, Priority, Assigned Department)
```

## Database Schema (Key Tables)

```sql
-- Users
users (id, email, password, role, created_at)

-- Complaints
complaints (
  id, ref_id, title, description, category,
  status, priority, created_at, resolved_at
)

-- Departments
departments (id, name, code, description)

-- Task Assignments
assignments (
  id, complaint_id, department_id, assigned_to,
  status, due_date, created_at
)

-- Notifications
notifications (
  id, user_id, type, message, read, created_at
)

-- Analytics Logs
analytics_logs (
  id, complaint_id, event_type, timestamp
)

-- Audit Logs
audit_logs (
  id, user_id, action, resource, timestamp
)
```

## API Request/Response Cycle

```
1. Request
   ├─ Method: GET/POST/PATCH/DELETE
   ├─ Endpoint: /api/resource
   ├─ Headers: Authorization, Content-Type
   └─ Body: JSON payload

2. Middleware Chain
   ├─ CORS Check
   ├─ Rate Limiting
   ├─ Authentication
   └─ Input Validation

3. Route Handler
   ├─ Parse Request
   ├─ Call Service Layer
   ├─ Perform Operations
   └─ Format Response

4. Response
   ├─ Status Code
   ├─ Headers
   └─ Body: JSON response

5. Error Handling
   ├─ Validation Errors → 400
   ├─ Auth Errors → 401/403
   ├─ Not Found → 404
   └─ Server Errors → 500
```

## Caching Strategy

```
Cache Hierarchy:
1. Browser Cache (Static assets, service worker)
2. CDN Cache (Images, static files via Vercel)
3. Redis Cache (API responses, session data)
4. Database Cache (Connection pool, query cache)

Cache Invalidation:
- Time-based (TTL)
- Event-based (on data update)
- Manual (admin trigger)
```

## Security Layers

```
1. Transport Layer
   ├─ HTTPS/TLS Encryption
   ├─ Certificate Validation
   └─ Secure Headers

2. Application Layer
   ├─ JWT Token Validation
   ├─ CORS Policy
   ├─ CSRF Protection
   └─ Rate Limiting

3. Data Layer
   ├─ SQL Injection Prevention
   ├─ Parameter Validation
   ├─ Encryption at Rest
   └─ Access Control

4. Audit Layer
   ├─ Activity Logging
   ├─ Error Logging
   └─ Security Events
```

## Performance Optimization

- **Code Splitting**: Dynamic imports with Next.js
- **Image Optimization**: Next.js Image component
- **Bundle Optimization**: Tree shaking, minification
- **Lazy Loading**: Components and routes
- **Caching**: API responses, static assets
- **Database**: Indexing, connection pooling
- **CDN**: Vercel's global CDN

## Scalability Considerations

- Microservices ready (can split services later)
- Horizontal scaling via load balancers
- Database replication and sharding
- Message queues for async tasks
- Distributed caching layer
- API versioning strategy

---

See [Installation](INSTALLATION.md) or [API Documentation](API.md) for more details.
