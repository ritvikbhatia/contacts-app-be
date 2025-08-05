# Contacts Management API Documentation

This NestJS application provides a complete contacts management system with multi-tenant architecture, JWT authentication, and comprehensive audit logging.

## Core Features

- 🔐 JWT-based authentication with multi-tenant support
- 👥 Full CRUD operations for contacts
- 📝 Notes management for each contact
- 📊 Comprehensive audit logging
- 🏢 Organization-based data isolation
- ✅ Input validation and error handling

## Authentication Endpoints

### 1. Register a New User
**POST** `/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "organizationId": "org-uuid-here"
}
```

**Response:**
```json
{
  "access_token": "jwt-token-here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username",
    "organizationId": "org-uuid-here",
    "createdAt": "2025-08-04T02:08:47.000Z",
    "updatedAt": "2025-08-04T02:08:47.000Z"
  }
}
```

### 2. Login with Existing User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "jwt-token-here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username",
    "organizationId": "org-uuid-here",
    "createdAt": "2025-08-04T02:08:47.000Z",
    "updatedAt": "2025-08-04T02:08:47.000Z"
  }
}
```

### 3. Get User Profile (Protected)
**GET** `/auth/profile`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "username",
  "organizationId": "org-uuid-here",
  "createdAt": "2025-08-04T02:08:47.000Z",
  "updatedAt": "2025-08-04T02:08:47.000Z"
}
```

## Organizations Endpoints

### 1. Create Organization
**POST** `/organizations`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Request Body:**
```json
{
  "name": "Acme Corporation",
  "description": "A sample organization"
}
```

**Response:**
```json
{
  "id": "org-uuid",
  "name": "Acme Corporation", 
  "description": "A sample organization",
  "createdAt": "2025-08-04T02:08:47.000Z",
  "updatedAt": "2025-08-04T02:08:47.000Z"
}
```

### 2. Get All Organizations
**GET** `/organizations`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

### 3. Get Organization by ID
**GET** `/organizations/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

## Contacts Endpoints

### 1. Create Contact
**POST** `/contacts`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "company": "Tech Corp",
  "jobTitle": "Software Engineer",
  "address": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94105",
  "country": "USA"
}
```

**Response:**
```json
{
  "id": "contact-uuid",
  "organizationId": "org-uuid",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "company": "Tech Corp",
  "jobTitle": "Software Engineer",
  "address": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94105",
  "country": "USA",
  "createdAt": "2025-08-04T02:08:47.000Z",
  "updatedAt": "2025-08-04T02:08:47.000Z",
  "createdBy": "user-uuid",
  "updatedBy": "user-uuid"
}
```

### 2. Get All Contacts
**GET** `/contacts`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Query Parameters:**
- `search` (optional): Search contacts by name, email, or company

**Example:**
```
GET /contacts?search=john
```

### 3. Get Contact by ID
**GET** `/contacts/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

### 4. Update Contact
**PATCH** `/contacts/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Request Body:** (partial update supported)
```json
{
  "phone": "+1987654321",
  "jobTitle": "Senior Software Engineer"
}
```

### 5. Delete Contact
**DELETE** `/contacts/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Response:** `204 No Content`

## Notes Endpoints

### 1. Create Note for Contact
**POST** `/contacts/{contactId}/notes`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Request Body:**
```json
{
  "content": "Had a great conversation about the new project requirements."
}
```

**Response:**
```json
{
  "id": "note-uuid",
  "contactId": "contact-uuid",
  "organizationId": "org-uuid",
  "content": "Had a great conversation about the new project requirements.",
  "createdAt": "2025-08-04T02:08:47.000Z",
  "updatedAt": "2025-08-04T02:08:47.000Z",
  "createdBy": "user-uuid",
  "updatedBy": "user-uuid"
}
```

### 2. Get All Notes for Contact
**GET** `/contacts/{contactId}/notes`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

### 3. Get Note by ID
**GET** `/contacts/{contactId}/notes/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

### 4. Update Note
**PATCH** `/contacts/{contactId}/notes/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Request Body:**
```json
{
  "content": "Updated note content with new information."
}
```

### 5. Delete Note
**DELETE** `/contacts/{contactId}/notes/{id}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Response:** `204 No Content`

## Audit Logs Endpoints

### 1. Get All Audit Logs for Organization
**GET** `/audit-logs`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Response:**
```json
[
  {
    "id": "audit-uuid",
    "entityType": "CONTACT",
    "entityId": "contact-uuid",
    "organizationId": "org-uuid",
    "action": "CREATE",
    "oldValues": null,
    "newValues": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com"
    },
    "changedFields": [],
    "performedBy": "user-uuid",
    "performedAt": "2025-08-04T02:08:47.000Z"
  }
]
```

### 2. Get Audit Logs for Specific Entity
**GET** `/audit-logs/{entityType}/{entityId}`

**Headers:**
```
Authorization: Bearer jwt-token-here
```

**Example:**
```
GET /audit-logs/CONTACT/contact-uuid-here
GET /audit-logs/NOTE/note-uuid-here
```

## API Testing Examples

You can test the API using curl, Postman, or any HTTP client:

### 1. Create an Organization First
```bash
curl -X POST http://localhost:3000/organizations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "My Company",
    "description": "A sample organization"
  }'
```

### 2. Register a New User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "password123",
    "organizationId": "your-org-uuid-here"
  }'
```

### 3. Login to Get JWT Token
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 4. Create a Contact
```bash
curl -X POST http://localhost:3000/contacts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "company": "Tech Corp",
    "jobTitle": "Software Engineer"
  }'
```

### 5. Add a Note to Contact
```bash
curl -X POST http://localhost:3000/contacts/CONTACT_UUID/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "content": "Initial meeting went well. Follow up next week."
  }'
```

### 6. Search Contacts
```bash
curl -X GET "http://localhost:3000/contacts?search=john" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 7. Get Audit Logs
```bash
curl -X GET http://localhost:3000/audit-logs \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## System Features

### 🔐 Authentication & Security
- ✅ JWT-based authentication with 24-hour expiration
- ✅ Password hashing using bcrypt with salt rounds
- ✅ Multi-tenant architecture with organization isolation
- ✅ Protected routes with JWT guards
- ✅ Input validation with class-validator
- ✅ Password fields excluded from API responses
- ✅ UUID validation for path parameters
- ✅ Proper error handling with consistent responses

### 👥 Contacts Management
- ✅ Full CRUD operations for contacts
- ✅ Search functionality across name, email, and company
- ✅ Comprehensive contact information storage
- ✅ Organization-scoped data access
- ✅ Audit trail for all contact operations

### 📝 Notes System
- ✅ Add unlimited notes to any contact
- ✅ Full CRUD operations for notes
- ✅ Automatic audit logging for note changes
- ✅ User attribution for note creation/updates

### 📊 Audit Logging
- ✅ Comprehensive audit trail for all data changes
- ✅ Track CREATE, UPDATE, DELETE operations
- ✅ Store old and new values for updates
- ✅ User attribution for all actions
- ✅ Organization-scoped audit logs
- ✅ Entity-specific audit log retrieval

### 🏢 Multi-Tenant Architecture
- ✅ Organization-based data isolation
- ✅ Users belong to specific organizations
- ✅ All data operations scoped to user's organization
- ✅ Secure data separation between tenants

## Environment Configuration

Create a `.env` file in the root directory:

```env
# Application Configuration
PORT=3000

# JWT Configuration  
JWT_SECRET=your-super-secure-jwt-secret-key-here-change-in-production

# Development/Production Environment
NODE_ENV=development
```

## Error Handling

The API returns consistent error responses:

```json
{
  "statusCode": 404,
  "timestamp": "2025-08-04T02:08:47.000Z",
  "path": "/contacts/invalid-uuid",
  "method": "GET",
  "message": "Contact not found"
}
```

### Common HTTP Status Codes
- `200 OK` - Successful GET/PATCH requests
- `201 Created` - Successful POST requests
- `204 No Content` - Successful DELETE requests
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid JWT token
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate data (e.g., email already exists)
- `500 Internal Server Error` - Server errors

## Data Models

### User
```typescript
{
  id: string;           // UUID
  email: string;        // Unique within organization
  username: string;     // Unique within organization
  organizationId: string; // Reference to organization
  createdAt: Date;
  updatedAt: Date;
  // password is excluded from responses
}
```

### Organization
```typescript
{
  id: string;           // UUID
  name: string;         // Organization name
  description?: string; // Optional description
  createdAt: Date;
  updatedAt: Date;
}
```

### Contact
```typescript
{
  id: string;           // UUID
  organizationId: string; // Reference to organization
  firstName: string;    // Required
  lastName: string;     // Required
  email?: string;       // Optional, validated if provided
  phone?: string;       // Optional
  company?: string;     // Optional
  jobTitle?: string;    // Optional
  address?: string;     // Optional
  city?: string;        // Optional
  state?: string;       // Optional
  zipCode?: string;     // Optional
  country?: string;     // Optional
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;    // User UUID who created
  updatedBy: string;    // User UUID who last updated
}
```

### Note
```typescript
{
  id: string;           // UUID
  contactId: string;    // Reference to contact
  organizationId: string; // Reference to organization
  content: string;      // Note content (required)
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;    // User UUID who created
  updatedBy: string;    // User UUID who last updated
}
```

### Audit Log
```typescript
{
  id: string;                    // UUID
  entityType: string;           // 'CONTACT', 'NOTE', etc.
  entityId: string;             // UUID of the entity
  organizationId: string;       // Reference to organization
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  oldValues?: Record<string, any>; // Previous values (for updates)
  newValues?: Record<string, any>; // New values
  changedFields?: string[];     // List of changed field names
  performedBy: string;          // User UUID who performed action
  performedAt: Date;            // When the action occurred
  ipAddress?: string;           // Optional IP address
  userAgent?: string;           // Optional user agent
}
```
