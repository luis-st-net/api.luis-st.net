# DELETE /v1/users/:id

Delete a user account (soft delete by default).

## Query Parameters

```typescript
interface QueryParameters {
  hardDelete?: boolean; // Permanently delete (default: false)
  deleteData?: boolean; // Also delete user's associated data
}
```

## Request Body

```typescript
// No request body (DELETE request)
```

## Response Bodies

### 200 OK
User successfully deleted.

```typescript
interface DeleteUserSuccessResponse {
  success: true;
  message: string;
  data: {
    userId: string;
    deletedAt: string;
    isPermanent: boolean;
    dataDeleted: boolean;
    associatedRecords: {
      devices: number;
      sessions: number;
    };
  };
}
```

### 400 Bad Request
Invalid user ID or query parameters.

```typescript
interface DeleteUserBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeleteUserUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to delete users.

```typescript
interface DeleteUserForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'users:delete';
  reason?: 'cannot_delete_self' | 'cannot_delete_admin';
}
```

### 404 Not Found
User not found or already deleted.

```typescript
interface DeleteUserNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while deleting user.

```typescript
interface DeleteUserServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
