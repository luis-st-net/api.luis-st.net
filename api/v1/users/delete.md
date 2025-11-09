# DELETE /api/v1/users/:id

Delete a user account (soft delete by default). Users can delete their own account; admin permission required for other users.

## Query Parameters

```typescript
interface QueryParameters {
  hardDelete?: boolean; // Permanently delete (admin only)
  deleteDevices?: boolean; // Also delete associated devices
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
interface UserDeleteSuccessResponse {
  success: true;
  message: string;
  data: {
    userId: string;
    deletedAt: string;
    isPermanent: boolean;
    devicesDeleted: number;
  };
}
```

### 400 Bad Request
Invalid user ID or query parameters.

```typescript
interface UserDeleteBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface UserDeleteUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to delete this user or attempting to delete primary admin.

```typescript
interface UserDeleteForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'cannot_delete_primary_admin' | 'cannot_delete_self_as_admin';
}
```

### 404 Not Found
User not found or already deleted.

```typescript
interface UserDeleteNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while deleting user.

```typescript
interface UserDeleteServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
