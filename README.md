# User/Device REST API Documentation

Comprehensive REST API documentation for a user and device management system with multiple authentication methods and role-based permission system.

## Overview

This API provides endpoints for:
- User authentication and management
- Device registration and verification
- Role-based access control (RBAC)
- Permission management
- API key generation for programmatic access

## Base URL

```
https://api.luis-st.net/api/v1
```

## Authentication Methods

The API supports multiple authentication methods:

### 1. JWT Token Authentication (Recommended)
Use the access token received from `/auth/login` endpoint:
```http
Authorization: Bearer <access_token>
```

### 2. API Key Authentication
Use an API key for programmatic access:
```http
X-API-Key: <api_key>
```

### 3. Session-based Authentication
Session cookies are set automatically after login.

## API Structure

### Authentication (`/api/v1/auth/`)
- [POST /register](api/v1/auth/register.md) - Register new user
- [POST /login](api/v1/auth/login.md) - Authenticate user
- [POST /logout](api/v1/auth/logout.md) - Logout user
- [POST /refresh](api/v1/auth/refresh.md) - Refresh access token
- [POST /verify-email](api/v1/auth/verify-email.md) - Verify email address
- [POST /forgot-password](api/v1/auth/forgot-password.md) - Request password reset
- [POST /reset-password](api/v1/auth/reset-password.md) - Reset password
- [GET /me](api/v1/auth/me.md) - Get current user profile

### User Management (`/api/v1/users/`)
- [GET /users](api/v1/users/list.md) - List all users (admin)
- [GET /users/:id](api/v1/users/get.md) - Get specific user
- [PUT /users/:id](api/v1/users/update.md) - Update user
- [DELETE /users/:id](api/v1/users/delete.md) - Delete user
- [GET /users/:id/devices](api/v1/users/get-devices.md) - Get user's devices
- [PUT /users/:id/role](api/v1/users/update-role.md) - Update user role (admin)
- [PUT /users/:id/permissions](api/v1/users/update-permissions.md) - Update user permissions (admin)

### Device Management (`/api/v1/devices/`)
- [GET /devices](api/v1/devices/list.md) - List all devices
- [POST /devices](api/v1/devices/register.md) - Register new device
- [GET /devices/:id](api/v1/devices/get.md) - Get specific device
- [PUT /devices/:id](api/v1/devices/update.md) - Update device
- [DELETE /devices/:id](api/v1/devices/delete.md) - Delete device
- [POST /devices/:id/verify](api/v1/devices/verify.md) - Verify device
- [GET /devices/:id/sessions](api/v1/devices/get-sessions.md) - Get device sessions

### Role Management (`/api/v1/roles/`)
- [GET /roles](api/v1/roles/list.md) - List all roles
- [POST /roles](api/v1/roles/create.md) - Create new role (admin)
- [GET /roles/:id](api/v1/roles/get.md) - Get specific role
- [PUT /roles/:id](api/v1/roles/update.md) - Update role (admin)
- [DELETE /roles/:id](api/v1/roles/delete.md) - Delete role (admin)

### Permission Management (`/api/v1/permissions/`)
- [GET /permissions](api/v1/permissions/list.md) - List all permissions
- [POST /permissions](api/v1/permissions/create.md) - Create permission (admin)

### API Key Management (`/api/v1/api-keys/`)
- [GET /api-keys](api/v1/api-keys/list.md) - List user's API keys
- [POST /api-keys](api/v1/api-keys/create.md) - Create new API key
- [DELETE /api-keys/:id](api/v1/api-keys/revoke.md) - Revoke API key

## Permission System

### Default Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **Admin** | Full system access | All permissions |
| **User** | Standard user access | Read own profile, manage own devices |
| **Guest** | Limited read-only access | Read public resources |

### Permission Format

Permissions follow the format: `resource:action`

Examples:
- `users:read` - Read user information
- `users:write` - Create/update users
- `users:delete` - Delete users
- `devices:manage` - Full device management
- `roles:manage` - Full role management

## Common Response Patterns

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

## Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found |
| 409 | Conflict - Duplicate resource |
| 422 | Unprocessable Entity - Validation error |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## Rate Limiting

Default rate limits:
- **Anonymous**: 100 requests per hour
- **Authenticated**: 1000 requests per hour
- **API Keys**: Custom limits per key

Rate limit headers:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640000000
```

## Pagination

Endpoints that return lists support pagination:

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

Response includes pagination metadata:
```typescript
{
  pagination: {
    page: number,
    limit: number,
    totalPages: number,
    totalCount: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean
  }
}
```

## Error Handling

### Authentication Errors
- Always include valid authentication credentials
- Refresh tokens before they expire
- Handle 401 responses by redirecting to login

### Validation Errors
- Check the `errors` array for field-specific validation messages
- Ensure all required fields are provided
- Follow data type and format requirements

### Permission Errors
- Check required permissions in documentation
- Request permission upgrades from administrators
- Use appropriate authentication method for the endpoint

## Examples

### User Registration Flow
1. Register: `POST /auth/register`
2. Verify email: `POST /auth/verify-email`
3. Login: `POST /auth/login`

### Device Registration Flow
1. Authenticate: `POST /auth/login`
2. Register device: `POST /devices`
3. Verify device: `POST /devices/:id/verify`

### API Key Creation Flow
1. Authenticate: `POST /auth/login`
2. Create API key: `POST /api-keys`
3. Use API key: Include in `X-API-Key` header

## Security Best Practices

1. **Never share API keys** - Treat them like passwords
2. **Use HTTPS** - All API calls must use HTTPS
3. **Rotate credentials** - Regularly update passwords and API keys
4. **Limit permissions** - Grant minimum required permissions
5. **Monitor activity** - Review access logs regularly
6. **Implement rate limiting** - Protect against abuse
7. **Validate input** - Always validate and sanitize user input

## Support

For questions or issues with this API, please contact:
- Email: support@luis-st.net
- Documentation: https://docs.luis-st.net
