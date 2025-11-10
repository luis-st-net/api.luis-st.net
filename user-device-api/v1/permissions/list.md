# GET /v1/permissions

List all available permissions in the system.

## Query Parameters

```typescript
interface QueryParameters {
  page?: number; // Default: 1
  limit?: number; // Default: 50, Max: 200
  resource?: string; // Filter by resource (e.g., 'users', 'devices', 'roles')
  action?: string; // Filter by action (e.g., 'read', 'create', 'update', 'delete')
  search?: string; // Search in permission name and description
  groupBy?: 'resource' | 'action' | 'none'; // Group permissions (default: 'none')
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved permissions list.

```typescript
interface PermissionsListSuccessResponse {
  success: true;
  message: string;
  data: {
    permissions: Array<{
      id: string;
      name: string; // Format: resource:action (e.g., 'users:read')
      description: string;
      resource: string;
      action: string;
      isSystem: boolean;
      createdAt: string;
    }>;
    pagination: {
      page: number;
      limit: number;
      totalPages: number;
      totalCount: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
    grouped?: Record<string, Array<{
      id: string;
      name: string;
      description: string;
      resource: string;
      action: string;
    }>>;
  };
}
```

### 400 Bad Request
Invalid query parameters.

```typescript
interface PermissionsListBadRequestResponse {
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
interface PermissionsListUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving permissions.

```typescript
interface PermissionsListServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
