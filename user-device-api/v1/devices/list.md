# GET /v1/devices

List all devices/services with pagination and filtering.

## Query Parameters

```typescript
interface QueryParameters {
  page?: number; // Default: 1
  limit?: number; // Default: 20, Max: 100
  sortBy?: 'createdAt' | 'name' | 'lastUsedAt'; // Default: 'createdAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
  search?: string; // Search in device name, client ID
  type?: 'service' | 'application' | 'integration'; // Filter by type
  status?: 'active' | 'inactive' | 'revoked'; // Filter by status
  ownerId?: string; // Filter by owner user ID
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
      clientId: string;
      name: string;
      type: 'service' | 'application' | 'integration';
      status: 'active' | 'inactive' | 'revoked';
      ownerId?: string; // User who owns this device
      createdAt: string;
      updatedAt: string;
      lastUsedAt?: string;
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
Insufficient permissions to list devices.

```typescript
interface DevicesListForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'devices:read';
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
