# GET /api/v1/devices/:id

Get detailed information about a specific device. Users can view their own devices; admin permission required for other users' devices.

## Query Parameters

```typescript
interface QueryParameters {
  includeSessions?: boolean; // Include active sessions
  includeActivity?: boolean; // Include recent activity log
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved device information.

```typescript
interface DeviceGetSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      userId: string;
      name: string;
      type: string;
      verified: boolean;
      active: boolean;
      lastUsedAt: string;
      lastIpAddress?: string;
      lastUserAgent?: string;
      createdAt: string;
      expiresAt?: string;
      deviceInfo?: {
        os?: string;
        osVersion?: string;
        browser?: string;
        browserVersion?: string;
        model?: string;
      };
    };
    sessions?: Array<{
      id: string;
      active: boolean;
      createdAt: string;
      expiresAt: string;
      lastActivityAt: string;
    }>;
    activity?: Array<{
      id: string;
      action: string;
      timestamp: string;
      ipAddress?: string;
    }>;
  };
}
```

### 400 Bad Request
Invalid device ID format.

```typescript
interface DeviceGetBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeviceGetUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view this device.

```typescript
interface DeviceGetForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
Device not found.

```typescript
interface DeviceGetNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving device.

```typescript
interface DeviceGetServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
