# POST /v1/users/:id/roles

Assign roles to a user.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface AssignRolesRequest {
  roleIds: string[]; // Array of role IDs to assign
  action: 'add' | 'remove' | 'set'; // add: add to existing, remove: remove from existing, set: replace all
}
```

## Response Bodies

### 200 OK
Roles successfully assigned to user.

```typescript
interface AssignRolesSuccessResponse {
  success: true;
  message: string;
  data: {
    userId: string;
    roles: {
      current: Array<{
        id: string;
        name: string;
      }>;
      added?: Array<{
        id: string;
        name: string;
      }>;
      removed?: Array<{
        id: string;
        name: string;
      }>;
    };
    effectivePermissions: string[];
  };
}
```

### 400 Bad Request
Invalid role IDs or action.

```typescript
interface AssignRolesBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  invalidRoleIds?: string[];
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface AssignRolesUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to assign roles.

```typescript
interface AssignRolesForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'users:manage_roles';
}
```

### 404 Not Found
User not found.

```typescript
interface AssignRolesNotFoundResponse {
  success: false;
  message: string;
  notFound: 'user' | 'roles';
  missingRoleIds?: string[];
}
```

### 500 Internal Server Error
Server error while assigning roles.

```typescript
interface AssignRolesServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
