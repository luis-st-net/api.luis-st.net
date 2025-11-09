# GET /api/v1/users

List all users with pagination, filtering, and sorting options. Requires admin permissions.

## Query Parameters

```typescript
interface QueryParameters {
  page?: number; // Default: 1
  limit?: number; // Default: 20, Max: 100
  sortBy?: 'createdAt' | 'username' | 'email' | 'lastLoginAt'; // Default: 'createdAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
  search?: string; // Search in username, email, firstName, lastName
  role?: string; // Filter by role
  emailVerified?: boolean; // Filter by email verification status
  includeDeleted?: boolean; // Include soft-deleted users (admin only)
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved users list.

```typescript
interface UsersListSuccessResponse {
  success: true;
  message: string;
  data: {
    users: Array<{
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      role: string;
      emailVerified: boolean;
      createdAt: string;
      lastLoginAt?: string;
      isDeleted?: boolean;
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
interface UsersListBadRequestResponse {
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
interface UsersListUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to list users.

```typescript
interface UsersListForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 500 Internal Server Error
Server error while retrieving users.

```typescript
interface UsersListServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
