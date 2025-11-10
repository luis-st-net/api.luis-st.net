# API Documentation

This repository contains comprehensive REST API documentation for two separate APIs:

## 1. [Authentication API](auth-api/README.md)

Handles authentication for both users (people) and devices (services/applications).

**Base URL**: `https://auth.luis-st.net`

### Features
- User authentication (email/password, OAuth)
- Device/service authentication (client credentials, certificates, JWT)
- Token management (refresh, revoke, introspect)
- Multiple authentication flows

### Key Endpoints
- `/v1/user-auth/*` - User authentication endpoints
- `/v1/device-auth/*` - Device/service authentication endpoints
- `/v1/token/*` - Token management endpoints

## 2. [User/Device Management API](user-device-api/README.md)

Manages users, devices, roles, and permissions with role-based access control (RBAC).

**Base URL**: `https://api.luis-st.net`

### Features
- User resource management (CRUD operations)
- Device/service resource management
- Role-based permission system
- Fine-grained access control

### Key Endpoints
- `/v1/users/*` - User management endpoints
- `/v1/devices/*` - Device management endpoints
- `/v1/roles/*` - Role management endpoints
- `/v1/permissions/*` - Permission endpoints

## Architecture Overview

```
┌─────────────────┐         ┌──────────────────────┐
│                 │         │                      │
│  Auth API       │◄────────│  Client Application  │
│                 │         │  (Web/Mobile/Service)│
└─────────────────┘         └──────────────────────┘
       │                              │
       │ Issues tokens                │ Uses tokens
       │                              │
       ▼                              ▼
┌─────────────────┐         ┌──────────────────────┐
│                 │         │                      │
│  Token Store    │         │  User/Device API     │
│                 │         │                      │
└─────────────────┘         └──────────────────────┘
```

## Authentication Flow

### For Users (People)
1. User submits credentials to **Auth API** (`/v1/user-auth/login`)
2. Auth API validates credentials and issues tokens
3. User uses access token to make requests to **User/Device API**
4. User/Device API validates token with Auth API
5. Requests are authorized based on user's roles/permissions

### For Devices (Services)
1. Device authenticates to **Auth API** using:
   - Client ID + Client Secret (`/v1/device-auth/client-credentials`)
   - X.509 Certificate (`/v1/device-auth/certificate`)
   - Signed JWT (`/v1/device-auth/jwt-bearer`)
2. Auth API validates credentials and issues access token
3. Device uses access token to make requests to **User/Device API**
4. Requests are authorized based on device's scopes/permissions

## Quick Start

### 1. Register a User
```bash
POST https://auth.luis-st.net/v1/user-auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "acceptedTerms": true
}
```

### 2. Login
```bash
POST https://auth.luis-st.net/v1/user-auth/login
Content-Type: application/json

{
  "emailOrUsername": "johndoe",
  "password": "SecurePass123!"
}
```

### 3. Use Token to Access Resources
```bash
GET https://api.luis-st.net/v1/users/me
Authorization: Bearer <access_token>
```

### 4. Register a Device/Service
```bash
POST https://api.luis-st.net/v1/devices
Authorization: Bearer <admin_access_token>
Content-Type: application/json

{
  "name": "My Service",
  "type": "service",
  "authMethod": "client_secret",
  "scopes": ["users:read", "devices:read"]
}
```

### 5. Device Authentication
```bash
POST https://auth.luis-st.net/v1/device-auth/client-credentials
Content-Type: application/json

{
  "clientId": "service-client-id",
  "clientSecret": "service-client-secret",
  "grantType": "client_credentials",
  "scope": "users:read devices:read"
}
```

## Common Response Format

All endpoints follow a consistent response structure:

### Success Response
```typescript
{
  success: true,
  message: string,
  data: object
}
```

### Error Response
```typescript
{
  success: false,
  message: string,
  errors?: Array<{
    field: string,
    message: string
  }>
}
```

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Unprocessable Entity |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Authentication Methods

### User Authentication (Auth API)
- **Email/Password**: Traditional authentication
- **OAuth 2.0**: Google, GitHub, Microsoft, etc.
- **Session-based**: Cookie-based sessions
- **JWT Tokens**: Bearer token authentication

### Device Authentication (Auth API)
- **Client Credentials**: OAuth 2.0 client_credentials flow
- **Certificate-based**: Mutual TLS (mTLS)
- **JWT Bearer**: Self-signed JWT tokens

## Security Best Practices

1. **Use HTTPS**: All API calls must use HTTPS
2. **Secure Storage**: Never commit secrets or tokens to version control
3. **Token Rotation**: Regularly rotate credentials and tokens
4. **Least Privilege**: Grant minimum required permissions
5. **Monitor Activity**: Review access logs regularly
6. **Rate Limiting**: Respect rate limits to prevent abuse
7. **Validate Input**: Always validate and sanitize user input

## Rate Limiting

### Auth API
- Anonymous: 50 requests/hour
- Authenticated users: 500 requests/hour
- Device/service: 1000 requests/hour

### User/Device API
- Anonymous: Not allowed
- Authenticated users: 1000 requests/hour
- Device/service: Custom limits per device

Rate limit headers:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640000000
```

## Support

- **Email**: support@luis-st.net
- **Documentation**: https://docs.luis-st.net
- **Status Page**: https://status.luis-st.net

## Changelog

- **v1.0.0** (2025-01-10): Initial API documentation release
