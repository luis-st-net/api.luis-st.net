# GET /api/v1/roles

List all available roles with their permissions.

## Query Parameters

```typescript
interface QueryParameters {
  page?: number; // Default: 1
  limit?: number; // Default: 20, Max: 100
  search?: string; // Search in role name and description
  includePermissions?: boolean; // Include detailed permissions for each role
  sortBy?: 'name' | 'createdAt' | 'userCount'; // Default: 'name'
  sortOrder?: 'asc' | 'desc'; // Default: 'asc'
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved roles list.

```typescript
interface RolesListSuccessResponse {
  success: true;
  message: string;
  data: {
    roles: Array<{
      id: string;
      name: string;
      description: string;
      isSystem: boolean; // System roles cannot be deleted
      userCount: number; // Number of users with this role
      createdAt: string;
      updatedAt: string;
      permissions?: Array<{
        id: string;
        name: string;
        resource: string;
        action: string;
      }>;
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
interface RolesListBadRequestResponse {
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
interface RolesListUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving roles.

```typescript
interface RolesListServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
