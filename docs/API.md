# API Documentation

## Base URL

```
http://localhost:3000/api
```

Production: `https://api.ps-crm.dev/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Response Format

All responses follow a standard format:

### Success Response (200)
```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  },
  "status": 400
}
```

## Endpoints

### Authentication

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user123",
      "email": "user@example.com",
      "role": "citizen"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "newuser@example.com",
  "password": "password123",
  "fullName": "John Doe"
}
```

#### Logout
```
POST /auth/logout
Authorization: Bearer <token>
```

### Complaints

#### Submit Complaint
```
POST /complaints
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Pothole on Main Street",
  "description": "Large pothole causing traffic hazards",
  "category": "infrastructure",
  "location": {
    "lat": 40.7128,
    "lng": -74.0060,
    "address": "Main Street, New York"
  },
  "priority": "high",
  "attachments": ["file_id_1", "file_id_2"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "complaint_123",
    "refId": "PS-2026-00001",
    "status": "new",
    "createdAt": "2026-03-10T10:30:00Z"
  }
}
```

#### List Complaints
```
GET /complaints?page=1&limit=10&status=open&category=infrastructure
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (int) - Page number (default: 1)
- `limit` (int) - Items per page (default: 10)
- `status` (string) - Filter by status: open, in-progress, resolved, closed
- `category` (string) - Filter by category
- `sortBy` (string) - Sort field: createdAt, priority, updatedAt
- `sortOrder` (string) - asc or desc

**Response:**
```json
{
  "success": true,
  "data": {
    "complaints": [
      {
        "id": "complaint_123",
        "refId": "PS-2026-00001",
        "title": "Pothole on Main Street",
        "status": "open",
        "category": "infrastructure",
        "priority": "high",
        "createdAt": "2026-03-10T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 45,
      "pages": 5
    }
  }
}
```

#### Get Complaint Details
```
GET /complaints/:id
Authorization: Bearer <token>
```

#### Update Complaint Status
```
PATCH /complaints/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "in-progress",
  "notes": "Started investigating the issue"
}
```

#### Add Comment to Complaint
```
POST /complaints/:id/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "comment": "Our team is working on this issue",
  "isInternal": false
}
```

#### Delete Complaint
```
DELETE /complaints/:id
Authorization: Bearer <token>
```

### User Profile

#### Get Current User
```
GET /auth/me
Authorization: Bearer <token>
```

#### Update Profile
```
PATCH /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Jane Doe",
  "phone": "+1234567890"
}
```

#### Change Password
```
POST /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "oldPassword": "current_password",
  "newPassword": "new_password"
}
```

### Admin - Departments

#### List Departments
```
GET /admin/departments
Authorization: Bearer <token>
```

#### Create Department
```
POST /admin/departments
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Department of Transportation",
  "code": "DOT",
  "description": "Handles road and infrastructure issues"
}
```

#### Update Department
```
PATCH /admin/departments/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Department Name"
}
```

#### Delete Department
```
DELETE /admin/departments/:id
Authorization: Bearer <token>
```

### Admin - Task Assignment

#### Assign Task
```
POST /admin/assignments
Authorization: Bearer <token>
Content-Type: application/json

{
  "complaintId": "complaint_123",
  "departmentId": "dept_456",
  "assignedTo": "staff_789",
  "dueDate": "2026-03-17T23:59:59Z"
}
```

#### List Assignments
```
GET /admin/assignments
Authorization: Bearer <token>
```

#### Update Assignment
```
PATCH /admin/assignments/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "completedAt": "2026-03-10T15:30:00Z"
}
```

### Analytics

#### Dashboard Metrics
```
GET /analytics/dashboard
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalComplaints": 1250,
    "openComplaints": 150,
    "resolvedComplaints": 950,
    "avgResolutionTime": 5.2,
    "satisfactionScore": 4.3,
    "categoriesBreakdown": {
      "infrastructure": 450,
      "utilities": 280,
      "civic": 200
    }
  }
}
```

#### Trends
```
GET /analytics/trends?period=month&startDate=2026-02-10&endDate=2026-03-10
Authorization: Bearer <token>
```

**Query Parameters:**
- `period` (string) - day, week, month, year
- `startDate` (ISO date)
- `endDate` (ISO date)

#### Department Performance
```
GET /analytics/departments/:departmentId/performance
Authorization: Bearer <token>
```

#### Export Report
```
POST /analytics/export
Authorization: Bearer <token>
Content-Type: application/json

{
  "format": "pdf",  // pdf, csv, excel
  "reportType": "summary",  // summary, detailed
  "startDate": "2026-02-10",
  "endDate": "2026-03-10"
}
```

**Response:** File download

### Notifications

#### Get User Notifications
```
GET /notifications?page=1&limit=20
Authorization: Bearer <token>
```

#### Mark as Read
```
PATCH /notifications/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "read": true
}
```

#### Notification Preferences
```
GET /notifications/preferences
Authorization: Bearer <token>
```

```
PATCH /notifications/preferences
Authorization: Bearer <token>
Content-Type: application/json

{
  "emailNotifications": true,
  "smsNotifications": false,
  "inAppNotifications": true
}
```

## Error Codes

| Code | HTTP Status | Description |
|------|------------|-------------|
| INVALID_CREDENTIALS | 401 | Email or password is incorrect |
| TOKEN_EXPIRED | 401 | JWT token has expired |
| UNAUTHORIZED | 403 | User does not have permission |
| NOT_FOUND | 404 | Resource not found |
| VALIDATION_ERROR | 400 | Invalid input data |
| DUPLICATE_EMAIL | 400 | Email already registered |
| INTERNAL_ERROR | 500 | Server error |

## Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: 
  - `X-RateLimit-Limit: 100`
  - `X-RateLimit-Remaining: 99`
  - `X-RateLimit-Reset: 1615300800`

## Pagination

Standard pagination parameters:
```
?page=1&limit=10&sortBy=createdAt&sortOrder=desc
```

## File Upload

#### Upload File
```
POST /uploads
Authorization: Bearer <token>
Content-Type: multipart/form-data

File: <binary_file>
```

**Max file size**: 5MB

**Allowed types**: jpg, jpeg, png, pdf, doc, docx, xls, xlsx

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "file_123",
    "url": "https://ps-crm.dev/uploads/file_123.jpg",
    "size": 2048,
    "type": "image/jpeg"
  }
}
```

## WebSocket Events

Real-time updates via WebSocket:

```javascript
const ws = new WebSocket('ws://localhost:3000/ws');

// Connect with auth token
ws.send(JSON.stringify({
  type: 'AUTH',
  token: 'your_jwt_token'
}));

// Listen for complaint updates
ws.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'COMPLAINT_UPDATE') {
    console.log('Complaint updated:', data.payload);
  }
});
```

## Testing with cURL

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get complaints
curl -X GET http://localhost:3000/api/complaints \
  -H "Authorization: Bearer <token>"

# Submit complaint
curl -X POST http://localhost:3000/api/complaints \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Complaint",
    "description": "Test description",
    "category": "infrastructure"
  }'
```

## SDK

A JavaScript/TypeScript SDK is available for easier integration:

```bash
npm install @ps-crm/sdk
```

Example usage:
```typescript
import { PSCRMClient } from '@ps-crm/sdk';

const client = new PSCRMClient({
  baseURL: 'https://api.ps-crm.dev',
  token: 'your_jwt_token'
});

// Submit complaint
const complaint = await client.complaints.create({
  title: 'Pothole',
  description: 'Large pothole on Main St',
  category: 'infrastructure'
});
```

---

For more information, visit the [documentation](/) or contact api-support@ps-crm.dev
