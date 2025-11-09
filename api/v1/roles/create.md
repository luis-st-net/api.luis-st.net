# POST /api/v1/roles

Create a new role with specified permissions. Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface CreateRoleRequest {
  name: string;
  description: string;
  permissions: string[]; // Array of permission IDs or names
  isDefault?: boolean; // Assign this role to new users by default
}
```

## Response Bodies

### 201 Created
Role successfully created.

```typescript
interface CreateRoleSuccessResponse {
  success: true;
  message: string;
  data: {
    role: {
      id: string;
      name: string;
      description: string;
      isSystem: boolean;
      isDefault: boolean;
      createdAt: string;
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
interface CreateRoleBadRequestResponse {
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
interface CreateRoleUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to create roles.

```typescript
interface CreateRoleForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 409 Conflict
Role with this name already exists.

```typescript
interface CreateRoleConflictResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during role creation.

```typescript
interface CreateRoleServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
