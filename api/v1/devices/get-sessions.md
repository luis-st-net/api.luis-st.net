# GET /api/v1/devices/:id/sessions

Get all active and past sessions for a specific device. Users can view their own device sessions; admin permission required for other users' devices.

## Query Parameters

```typescript
interface QueryParameters {
  includeExpired?: boolean; // Include expired sessions
  page?: number; // Default: 1
  limit?: number; // Default: 20, Max: 100
  sortBy?: 'lastActivityAt' | 'createdAt'; // Default: 'lastActivityAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved device sessions.

```typescript
interface DeviceSessionsSuccessResponse {
  success: true;
  message: string;
  data: {
    sessions: Array<{
      id: string;
      deviceId: string;
      active: boolean;
      createdAt: string;
      expiresAt: string;
      lastActivityAt: string;
      ipAddress?: string;
      location?: {
        country?: string;
        city?: string;
        coordinates?: {
          lat: number;
          lon: number;
        };
      };
      userAgent?: string;
    }>;
    pagination: {
      page: number;
      limit: number;
      totalPages: number;
      totalCount: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
    activeSessionsCount: number;
  };
}
```

### 400 Bad Request
Invalid device ID or query parameters.

```typescript
interface DeviceSessionsBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeviceSessionsUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view this device's sessions.

```typescript
interface DeviceSessionsForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
Device not found.

```typescript
interface DeviceSessionsNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving sessions.

```typescript
interface DeviceSessionsServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
