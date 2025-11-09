# GET /api/v1/devices

List all devices for the authenticated user or all devices (admin only).

## Query Parameters

```typescript
interface QueryParameters {
  page?: number; // Default: 1
  limit?: number; // Default: 20, Max: 100
  sortBy?: 'lastUsedAt' | 'createdAt' | 'name'; // Default: 'lastUsedAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
  verified?: boolean; // Filter by verification status
  active?: boolean; // Filter by active status
  type?: string; // Filter by device type (mobile, desktop, tablet, etc.)
  userId?: string; // Filter by user (admin only)
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved devices list.

```typescript
interface DevicesListSuccessResponse {
  success: true;
  message: string;
  data: {
    devices: Array<{
      id: string;
      userId: string;
      name: string;
      type: string;
      verified: boolean;
      active: boolean;
      lastUsedAt: string;
      lastIpAddress?: string;
      createdAt: string;
      expiresAt?: string;
    }>;
    pagination: {
      page: number;
      limit: number;
      totalPages: number;
      totalCount: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
}
```

### 400 Bad Request
Invalid query parameters.

```typescript
interface DevicesListBadRequestResponse {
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
interface DevicesListUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view all devices.

```typescript
interface DevicesListForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 500 Internal Server Error
Server error while retrieving devices.

```typescript
interface DevicesListServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
