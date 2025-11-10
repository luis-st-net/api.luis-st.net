# PUT /v1/users/:id

Update user information.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UpdateUserRequest {
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  status?: 'active' | 'inactive' | 'suspended';
  emailVerified?: boolean;
  profileImage?: string;
  metadata?: Record<string, any>;
}
```

## Response Bodies

### 200 OK
User successfully updated.

```typescript
interface UpdateUserSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      status: 'active' | 'inactive' | 'suspended';
      emailVerified: boolean;
      updatedAt: string;
    };
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface UpdateUserBadRequestResponse {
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
interface UpdateUserUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to update this user.

```typescript
interface UpdateUserForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'users:update';
}
```

### 404 Not Found
User not found.

```typescript
interface UpdateUserNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Email or username already taken by another user.

```typescript
interface UpdateUserConflictResponse {
  success: false;
  message: string;
  conflictField: 'email' | 'username';
  value: string;
}
```

### 500 Internal Server Error
Server error while updating user.

```typescript
interface UpdateUserServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
