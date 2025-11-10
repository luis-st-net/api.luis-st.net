# User/Device Management API

Resource management API for users, devices, roles, and permissions with role-based access control (RBAC).

## Base URL

```
https://api.luis-st.net
```

## Overview

The User/Device Management API provides CRUD operations for managing users, devices, roles, and permissions. All requests must be authenticated using tokens obtained from the [Authentication API](../auth-api/README.md).

### Key Features

- **User Management**: Create, read, update, delete user accounts
- **Device Management**: Manage device/service registrations
- **Role-Based Access Control (RBAC)**: Flexible permission system
- **Audit Trail**: Track changes and access patterns
- **Fine-grained Permissions**: Resource-action based permissions

## Authentication

All endpoints require authentication via the Auth API. Include the access token in the Authorization header:

```http
Authorization: Bearer <access_token>
```

Tokens are obtained from the Authentication API:
- User tokens: `/v1/user-auth/login`
- Device tokens: `/v1/device-auth/*`

## API Endpoints

### User Management (`/v1/users/`)

| Method | Endpoint | Description | Required Permission |
|--------|----------|-------------|---------------------|
| GET | [/v1/users](v1/users/list.md) | List all users | `users:read` |
| GET | [/v1/users/:id](v1/users/get.md) | Get specific user | `users:read` |
| POST | [/v1/users](v1/users/create.md) | Create new user | `users:create` |
| PUT | [/v1/users/:id](v1/users/update.md) | Update user | `users:update` |
| DELETE | [/v1/users/:id](v1/users/delete.md) | Delete user | `users:delete` |
| POST | [/v1/users/:id/roles](v1/users/assign-roles.md) | Assign roles to user | `users:manage_roles` |

### Device Management (`/v1/devices/`)

| Method | Endpoint | Description | Required Permission |
|--------|----------|-------------|---------------------|
| GET | [/v1/devices](v1/devices/list.md) | List all devices | `devices:read` |
| GET | [/v1/devices/:id](v1/devices/get.md) | Get specific device | `devices:read` |
| POST | [/v1/devices](v1/devices/create.md) | Register new device | `devices:create` |
| PUT | [/v1/devices/:id](v1/devices/update.md) | Update device | `devices:update` |
| DELETE | [/v1/devices/:id](v1/devices/delete.md) | Delete/revoke device | `devices:delete` |
| POST | [/v1/devices/:id/rotate-credentials](v1/devices/rotate-credentials.md) | Rotate device credentials | `devices:manage_credentials` |

### Role Management (`/v1/roles/`)

| Method | Endpoint | Description | Required Permission |
|--------|----------|-------------|---------------------|
| GET | [/v1/roles](v1/roles/list.md) | List all roles | None (public) |
| POST | [/v1/roles](v1/roles/create.md) | Create new role | `roles:create` |
| PUT | [/v1/roles/:id](v1/roles/update.md) | Update role | `roles:update` |
| DELETE | [/v1/roles/:id](v1/roles/delete.md) | Delete role | `roles:delete` |

### Permission Management (`/v1/permissions/`)

| Method | Endpoint | Description | Required Permission |
|--------|----------|-------------|---------------------|
| GET | [/v1/permissions](v1/permissions/list.md) | List all permissions | None (public) |

## Permission System

### Permission Format

Permissions follow the format: `resource:action`

| Resource | Actions | Examples |
|----------|---------|----------|
| users | read, create, update, delete, manage_roles | `users:read`, `users:delete` |
| devices | read, create, update, delete, manage_credentials | `devices:read`, `devices:manage_credentials` |
| roles | read, create, update, delete | `roles:create`, `roles:update` |
| permissions | read | `permissions:read` |

### Default Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **Admin** | Full system access | All permissions |
| **User Manager** | Manage users | `users:*`, `roles:read` |
| **Device Manager** | Manage devices | `devices:*` |
| **User** | Standard user | Own profile only |
| **Read Only** | View-only access | `users:read`, `devices:read`, `roles:read` |

### Permission Inheritance

Users can have:
1. **Role-based permissions**: Inherited from assigned roles
2. **Direct permissions**: Granted directly to the user
3. **Effective permissions**: Union of role-based and direct permissions

## Common Response Format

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
| 401 | Unauthorized - Not authenticated |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found |
| 409 | Conflict - Duplicate resource |
| 422 | Unprocessable Entity - Validation error |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Pagination

Endpoints that return lists support pagination:

### Query Parameters
```typescript
{
  page?: number;      // Default: 1
  limit?: number;     // Default: 20, Max: 100
  sortBy?: string;    // Field to sort by
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
}
```

### Response Format
```typescript
{
  data: {
    items: Array<...>,
    pagination: {
      page: number,
      limit: number,
      totalPages: number,
      totalCount: number,
      hasNextPage: boolean,
      hasPreviousPage: boolean
    }
  }
}
```

## Examples

### User Management

#### Create a User
```bash
POST /v1/users
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "email": "newuser@example.com",
  "username": "newuser",
  "firstName": "John",
  "lastName": "Doe",
  "roleIds": ["role-user-id"]
}
```

#### List Users with Filtering
```bash
GET /v1/users?page=1&limit=20&search=john&status=active&sortBy=createdAt&sortOrder=desc
Authorization: Bearer <access_token>
```

#### Assign Roles to User
```bash
POST /v1/users/user-123/roles
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "roleIds": ["admin-role-id", "user-role-id"],
  "action": "add"
}
```

### Device Management

#### Register a New Device
```bash
POST /v1/devices
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Production API Service",
  "description": "Main production API backend",
  "type": "service",
  "authMethod": "client_secret",
  "scopes": ["users:read", "users:create", "devices:read"],
  "ownerId": "user-123"
}

# Response includes clientSecret - store securely!
{
  "data": {
    "clientId": "svc_abc123",
    "clientSecret": "secret_xyz789" // Only shown once!
  }
}
```

#### Rotate Device Credentials
```bash
POST /v1/devices/device-123/rotate-credentials
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "credentialType": "client_secret",
  "gracePeriodSeconds": 300
}
```

### Role Management

#### Create a Custom Role
```bash
POST /v1/roles
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Content Manager",
  "description": "Can manage users but not devices",
  "permissionIds": [
    "users:read",
    "users:create",
    "users:update"
  ]
}
```

#### Update Role Permissions
```bash
PUT /v1/roles/role-123
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Content Manager",
  "description": "Updated description",
  "permissionIds": [
    "users:read",
    "users:create",
    "users:update",
    "users:delete"
  ]
}
```

## Security Best Practices

### Token Management
- Store access tokens securely
- Refresh tokens before expiration
- Never expose tokens in URLs or logs
- Revoke tokens when no longer needed

### Permission Management
- Follow principle of least privilege
- Regularly audit role assignments
- Use service accounts for automation
- Rotate device credentials regularly

### Data Protection
- Validate all input data
- Use HTTPS for all requests
- Implement rate limiting
- Monitor for suspicious activity

## Rate Limiting

- **Authenticated Users**: 1000 requests/hour
- **Devices/Services**: Custom limits per device
- **Anonymous**: Not allowed

Rate limit headers:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640000000
```

## Webhooks (Coming Soon)

Subscribe to events:
- `user.created`
- `user.updated`
- `user.deleted`
- `device.created`
- `device.revoked`
- `role.updated`

## Audit Logs (Coming Soon)

Track all operations:
- Who performed the action
- What was changed
- When it happened
- IP address and user agent

## Support

For issues or questions:
- Email: api-support@luis-st.net
- Documentation: https://docs.luis-st.net/user-device-api
- Status Page: https://status.luis-st.net

## Changelog

- **v1.0.0** (2025-01-10): Initial release
  - User management endpoints
  - Device management endpoints
  - Role-based access control
  - Permission system
