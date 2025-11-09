# DELETE /api/v1/roles/:id

Delete a role. Users with this role will be assigned the default role. Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  reassignToRole?: string; // Role ID to reassign users to (default: system default role)
}
```

## Request Body

```typescript
// No request body (DELETE request)
```

## Response Bodies

### 200 OK
Role successfully deleted.

```typescript
interface DeleteRoleSuccessResponse {
  success: true;
  message: string;
  data: {
    roleId: string;
    deletedAt: string;
    usersReassigned: number;
    reassignedToRole: {
      id: string;
      name: string;
    };
  };
}
```

### 400 Bad Request
Invalid role ID or query parameters.

```typescript
interface DeleteRoleBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeleteRoleUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or attempting to delete system role.

```typescript
interface DeleteRoleForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'system_role_immutable' | 'default_role_undeletable';
}
```

### 404 Not Found
Role not found or already deleted.

```typescript
interface DeleteRoleNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while deleting role.

```typescript
interface DeleteRoleServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
