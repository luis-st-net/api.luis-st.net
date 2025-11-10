# Authentication API

Centralized authentication service for both users (people) and devices (services/applications).

## Base URL

```
https://auth.luis-st.net
```

## Overview

The Authentication API handles all authentication flows for the platform, issuing tokens that can be used to access protected resources in other APIs (like the User/Device Management API).

### Key Features

- **Dual Authentication**: Separate flows for users and devices
- **Multiple Auth Methods**: Support for various authentication mechanisms
- **OAuth 2.0 Compliant**: Follows OAuth 2.0 and related RFCs
- **Token Management**: Comprehensive token lifecycle management

## API Endpoints

### User Authentication (`/v1/user-auth/`)

For people logging into websites and applications.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | [/v1/user-auth/register](v1/user-auth/register.md) | Register a new user account |
| POST | [/v1/user-auth/login](v1/user-auth/login.md) | Login with email/password |
| POST | [/v1/user-auth/logout](v1/user-auth/logout.md) | Logout and invalidate session |
| POST | [/v1/user-auth/forgot-password](v1/user-auth/forgot-password.md) | Request password reset |
| POST | [/v1/user-auth/reset-password](v1/user-auth/reset-password.md) | Reset password with token |
| POST | [/v1/user-auth/verify-email](v1/user-auth/verify-email.md) | Verify email address |
| GET | [/v1/user-auth/oauth/{provider}/login](v1/user-auth/oauth-login.md) | Initiate OAuth login |
| GET | [/v1/user-auth/oauth/{provider}/callback](v1/user-auth/oauth-callback.md) | Handle OAuth callback |

### Device Authentication (`/v1/device-auth/`)

For services and applications authenticating programmatically.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | [/v1/device-auth/client-credentials](v1/device-auth/client-credentials.md) | Authenticate with client ID/secret |
| POST | [/v1/device-auth/certificate](v1/device-auth/certificate.md) | Authenticate with X.509 certificate |
| POST | [/v1/device-auth/jwt-bearer](v1/device-auth/jwt-bearer.md) | Authenticate with signed JWT |

### Token Management (`/v1/token/`)

Token lifecycle management endpoints.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | [/v1/token/refresh](v1/token/refresh.md) | Refresh an expired access token |
| POST | [/v1/token/revoke](v1/token/revoke.md) | Revoke a token |
| POST | [/v1/token/introspect](v1/token/introspect.md) | Check token validity and metadata |

## Authentication Methods

### User Authentication

#### 1. Email/Password
Traditional username/password authentication for websites and mobile apps.

```bash
POST /v1/user-auth/login
Content-Type: application/json

{
  "emailOrUsername": "user@example.com",
  "password": "SecurePass123!",
  "rememberMe": true
}
```

#### 2. OAuth 2.0
Social login with third-party providers (Google, GitHub, Microsoft, etc.).

```bash
# Step 1: Redirect user to OAuth provider
GET /v1/user-auth/oauth/google/login?redirectUri=https://myapp.com/callback

# Step 2: Handle callback (automatically)
GET /v1/user-auth/oauth/google/callback?code=...&state=...
```

### Device Authentication

#### 1. Client Credentials (Client ID + Secret)
OAuth 2.0 client credentials flow for trusted services.

```bash
POST /v1/device-auth/client-credentials
Content-Type: application/json

{
  "clientId": "my-service-id",
  "clientSecret": "my-service-secret",
  "grantType": "client_credentials",
  "scope": "users:read devices:read"
}
```

#### 2. Certificate-based (mTLS)
X.509 certificate authentication for high-security environments.

```bash
# Client certificate provided via TLS handshake
POST /v1/device-auth/certificate
Content-Type: application/json
# Client certificate in TLS connection

{
  "clientId": "my-service-id",
  "scope": "users:read devices:read"
}
```

#### 3. JWT Bearer
Self-signed JWT tokens for service-to-service authentication.

```bash
POST /v1/device-auth/jwt-bearer
Content-Type: application/json

{
  "grantType": "urn:ietf:params:oauth:grant-type:jwt-bearer",
  "assertion": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "scope": "users:read devices:read"
}
```

## Token Types

### Access Token
- **Purpose**: Authenticate API requests
- **Lifetime**: 1 hour (configurable)
- **Format**: JWT
- **Usage**: `Authorization: Bearer <access_token>`

### Refresh Token
- **Purpose**: Obtain new access tokens
- **Lifetime**: 30 days (configurable)
- **Format**: Opaque string
- **Usage**: POST to `/v1/token/refresh`

## Token Flow

### For Users

```
┌──────────┐                                           ┌──────────┐
│          │  1. POST /v1/user-auth/login             │          │
│  Client  │──────────────────────────────────────────>│ Auth API │
│          │     {email, password}                     │          │
│          │                                           │          │
│          │  2. {accessToken, refreshToken}          │          │
│          │<──────────────────────────────────────────│          │
│          │                                           │          │
│          │  3. GET /v1/users/me                     │          │
│          │──────────────────────────────────────────>│User/     │
│          │     Authorization: Bearer <token>         │Device API│
│          │                                           │          │
│          │  4. User data                             │          │
│          │<──────────────────────────────────────────│          │
└──────────┘                                           └──────────┘
```

### For Devices

```
┌──────────┐                                           ┌──────────┐
│          │  1. POST /v1/device-auth/client-credentials │        │
│  Service │──────────────────────────────────────────>│ Auth API │
│          │     {clientId, clientSecret}              │          │
│          │                                           │          │
│          │  2. {accessToken}                         │          │
│          │<──────────────────────────────────────────│          │
│          │                                           │          │
│          │  3. GET /v1/users                         │          │
│          │──────────────────────────────────────────>│User/     │
│          │     Authorization: Bearer <token>         │Device API│
│          │                                           │          │
│          │  4. Users list                            │          │
│          │<──────────────────────────────────────────│          │
└──────────┘                                           └──────────┘
```

## Error Responses

All endpoints follow OAuth 2.0 error format:

```typescript
{
  success: false,
  message: string,
  error: 'invalid_request' | 'invalid_client' | 'invalid_grant' | 'unauthorized_client' | 'unsupported_grant_type' | 'invalid_scope',
  errorDescription?: string
}
```

## Security Considerations

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Token Security
- Access tokens are short-lived (1 hour)
- Refresh tokens are long-lived (30 days)
- Refresh token rotation on each use
- Automatic revocation on suspicious activity

### Rate Limiting
- Failed login attempts: 5 per 15 minutes
- Password reset requests: 3 per hour
- Token refresh: 10 per minute

### Account Security
- Email verification required
- Account lockout after repeated failed attempts
- Password reset link expiration: 1 hour
- Session tracking and management

## Supported OAuth Providers

| Provider | Status | Scopes Required |
|----------|--------|-----------------|
| Google | ✅ Supported | profile, email |
| GitHub | ✅ Supported | user:email |
| Microsoft | ✅ Supported | User.Read |
| Facebook | 🚧 Coming Soon | email, public_profile |
| Apple | 🚧 Coming Soon | name, email |

## Examples

### Complete User Registration Flow

```bash
# 1. Register
POST /v1/user-auth/register
{
  "email": "john@example.com",
  "username": "johndoe",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "acceptedTerms": true
}

# 2. Verify Email (user clicks link in email)
POST /v1/user-auth/verify-email
{
  "token": "verification-token-from-email"
}

# 3. Login
POST /v1/user-auth/login
{
  "emailOrUsername": "johndoe",
  "password": "SecurePass123!"
}

# Response includes tokens
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "rt_abc123...",
    "expiresIn": 3600
  }
}
```

### Complete Device Registration Flow

```bash
# 1. Register device (done via User/Device API by admin)
POST https://api.luis-st.net/v1/devices
Authorization: Bearer <admin_token>
{
  "name": "My Service",
  "type": "service",
  "authMethod": "client_secret",
  "scopes": ["users:read"]
}

# Response includes clientId and clientSecret
{
  "data": {
    "clientId": "svc_abc123",
    "clientSecret": "secret_xyz789" // Store securely!
  }
}

# 2. Authenticate
POST /v1/device-auth/client-credentials
{
  "clientId": "svc_abc123",
  "clientSecret": "secret_xyz789",
  "grantType": "client_credentials"
}

# Response includes access token
{
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 3600
  }
}
```

## Support

For issues or questions:
- Email: auth-support@luis-st.net
- Documentation: https://docs.luis-st.net/auth-api
