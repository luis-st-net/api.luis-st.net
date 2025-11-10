# GET /v1/users/:id

Get detailed information about a specific user.

## Query Parameters

```typescript
interface QueryParameters {
  includeDevices?: boolean; // Include user's registered devices
  includeRoles?: boolean; // Include user's roles
  includePermissions?: boolean; // Include user's effective permissions
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved user information.

```typescript
interface UserGetSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      status: 'active' | 'inactive' | 'suspended';
      emailVerified: boolean;
      profileImage?: string;
      phoneNumber?: string;
      createdAt: string;
      updatedAt: string;
      lastLoginAt?: string;
      metadata?: Record<string, any>;
    };
    devices?: Array<{
      id: string;
      name: string;
      type: string;
      lastUsedAt: string;
    }>;
    roles?: Array<{
      id: string;
      name: string;
      description: string;
    }>;
    permissions?: string[];
  };
}
```

### 400 Bad Request
Invalid user ID format.

```typescript
interface UserGetBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface UserGetUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view this user.

```typescript
interface UserGetForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'users:read';
}
```

### 404 Not Found
User not found.

```typescript
interface UserGetNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving user.

```typescript
interface UserGetServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
