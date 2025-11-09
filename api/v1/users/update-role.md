# PUT /api/v1/users/:id/role

Update a user's role. Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UpdateUserRoleRequest {
  role: string; // Role name or ID
  reason?: string; // Reason for role change (logged for audit)
}
```

## Response Bodies

### 200 OK
User role successfully updated.

```typescript
interface UpdateRoleSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      previousRole: string;
      newRole: string;
      updatedAt: string;
    };
    permissions: string[]; // Updated permissions list
  };
}
```

### 400 Bad Request
Invalid role or user ID.

```typescript
interface UpdateRoleBadRequestResponse {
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
interface UpdateRoleUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or attempting to modify own role.

```typescript
interface UpdateRoleForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'cannot_modify_own_role' | 'cannot_modify_higher_role';
}
```

### 404 Not Found
User or role not found.

```typescript
interface UpdateRoleNotFoundResponse {
  success: false;
  message: string;
  notFound: 'user' | 'role';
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
