# GET /api/v1/users/:id

Get detailed information about a specific user. Users can view their own profile; admin permission required for other users.

## Query Parameters

```typescript
interface QueryParameters {
  includeDevices?: boolean; // Include user's devices
  includePermissions?: boolean; // Include detailed permissions
  includeActivity?: boolean; // Include recent activity log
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
      role: string;
      permissions: string[];
      emailVerified: boolean;
      createdAt: string;
      updatedAt: string;
      lastLoginAt?: string;
      profileImage?: string;
    };
    devices?: Array<{
      id: string;
      name: string;
      type: string;
      verified: boolean;
      lastUsedAt: string;
      createdAt: string;
    }>;
    detailedPermissions?: Array<{
      id: string;
      name: string;
      description: string;
      resource: string;
      action: string;
    }>;
    activity?: Array<{
      id: string;
      action: string;
      resource: string;
      timestamp: string;
      ipAddress?: string;
      userAgent?: string;
    }>;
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
  requiredPermission: string;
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
