# GET /api/v1/roles/:id

Get detailed information about a specific role.

## Query Parameters

```typescript
interface QueryParameters {
  includeUsers?: boolean; // Include list of users with this role (admin only)
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved role information.

```typescript
interface RoleGetSuccessResponse {
  success: true;
  message: string;
  data: {
    role: {
      id: string;
      name: string;
      description: string;
      isSystem: boolean;
      isDefault: boolean;
      userCount: number;
      createdAt: string;
      updatedAt: string;
      permissions: Array<{
        id: string;
        name: string;
        description: string;
        resource: string;
        action: string;
      }>;
    };
    users?: Array<{
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
    }>;
  };
}
```

### 400 Bad Request
Invalid role ID format.

```typescript
interface RoleGetBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface RoleGetUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view user list.

```typescript
interface RoleGetForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
Role not found.

```typescript
interface RoleGetNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving role.

```typescript
interface RoleGetServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
