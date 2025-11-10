# PUT /v1/roles/:id

Update role information and permissions.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UpdateRoleRequest {
  name?: string;
  description?: string;
  permissionIds?: string[]; // Replace all permissions (use PATCH for add/remove)
}
```

## Response Bodies

### 200 OK
Role successfully updated.

```typescript
interface UpdateRoleSuccessResponse {
  success: true;
  message: string;
  data: {
    role: {
      id: string;
      name: string;
      description: string;
      updatedAt: string;
      permissions: Array<{
        id: string;
        name: string;
        resource: string;
        action: string;
      }>;
    };
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface UpdateRoleBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  invalidPermissionIds?: string[];
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface UpdateRoleUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or attempting to modify system role.

```typescript
interface UpdateRoleForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'system_role_immutable';
  requiredPermission?: 'roles:update';
}
```

### 404 Not Found
Role not found.

```typescript
interface UpdateRoleNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Role name already exists.

```typescript
interface UpdateRoleConflictResponse {
  success: false;
  message: string;
  conflictField: 'name';
}
```

### 500 Internal Server Error
Server error while updating role.

```typescript
interface UpdateRoleServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
