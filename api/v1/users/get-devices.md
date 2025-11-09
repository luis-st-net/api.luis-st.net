# GET /api/v1/users/:id/devices

Get all devices registered to a specific user. Users can view their own devices; admin permission required for other users.

## Query Parameters

```typescript
interface QueryParameters {
  includeInactive?: boolean; // Include inactive/revoked devices
  sortBy?: 'lastUsedAt' | 'createdAt'; // Default: 'lastUsedAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved user's devices.

```typescript
interface UserDevicesSuccessResponse {
  success: true;
  message: string;
  data: {
    devices: Array<{
      id: string;
      name: string;
      type: string;
      verified: boolean;
      active: boolean;
      lastUsedAt: string;
      lastIpAddress?: string;
      lastUserAgent?: string;
      createdAt: string;
      expiresAt?: string;
    }>;
    totalCount: number;
    activeCount: number;
  };
}
```

### 400 Bad Request
Invalid user ID format.

```typescript
interface UserDevicesBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface UserDevicesUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view this user's devices.

```typescript
interface UserDevicesForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
User not found.

```typescript
interface UserDevicesNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving devices.

```typescript
interface UserDevicesServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
