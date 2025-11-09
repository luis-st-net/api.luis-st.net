# PUT /api/v1/users/:id/permissions

Update a user's specific permissions (independent of role). Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UpdateUserPermissionsRequest {
  permissions: string[]; // Array of permission IDs or names
  action: 'add' | 'remove' | 'set'; // add: add to existing, remove: remove from existing, set: replace all
  reason?: string; // Reason for permission change (logged for audit)
}
```

## Response Bodies

### 200 OK
User permissions successfully updated.

```typescript
interface UpdatePermissionsSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      role: string;
    };
    permissions: {
      previous: string[];
      current: string[];
      added: string[];
      removed: string[];
    };
    updatedAt: string;
  };
}
```

### 400 Bad Request
Invalid permissions or action.

```typescript
interface UpdatePermissionsBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  invalidPermissions?: string[];
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface UpdatePermissionsUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or attempting to grant higher permissions.

```typescript
interface UpdatePermissionsForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'cannot_modify_own_permissions' | 'cannot_grant_higher_permissions';
}
```

### 404 Not Found
User not found.

```typescript
interface UpdatePermissionsNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while updating permissions.

```typescript
interface UpdatePermissionsServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
