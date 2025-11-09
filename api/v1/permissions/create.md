# POST /api/v1/permissions

Create a new permission. Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface CreatePermissionRequest {
  name: string; // Unique permission name (e.g., 'users:read')
  description: string;
  resource: string; // Resource type (e.g., 'users', 'devices', 'roles')
  action: string; // Action type (e.g., 'read', 'write', 'delete', 'manage')
}
```

## Response Bodies

### 201 Created
Permission successfully created.

```typescript
interface CreatePermissionSuccessResponse {
  success: true;
  message: string;
  data: {
    permission: {
      id: string;
      name: string;
      description: string;
      resource: string;
      action: string;
      isSystem: boolean;
      createdAt: string;
    };
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface CreatePermissionBadRequestResponse {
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
interface CreatePermissionUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to create permissions.

```typescript
interface CreatePermissionForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 409 Conflict
Permission with this name already exists.

```typescript
interface CreatePermissionConflictResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during permission creation.

```typescript
interface CreatePermissionServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
