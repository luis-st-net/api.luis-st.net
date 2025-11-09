# PUT /api/v1/users/:id

Update user information. Users can update their own profile; admin permission required for other users.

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
  profileImage?: string;
  currentPassword?: string; // Required if updating email or password
  newPassword?: string;
  confirmPassword?: string;
}
```

## Response Bodies

### 200 OK
User successfully updated.

```typescript
interface UserUpdateSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      role: string;
      emailVerified: boolean;
      updatedAt: string;
    };
    emailVerificationRequired?: boolean;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface UserUpdateBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Not authenticated or incorrect current password.

```typescript
interface UserUpdateUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'missing_token' | 'invalid_token' | 'incorrect_password';
}
```

### 403 Forbidden
Insufficient permissions to update this user.

```typescript
interface UserUpdateForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
User not found.

```typescript
interface UserUpdateNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Email or username already taken.

```typescript
interface UserUpdateConflictResponse {
  success: false;
  message: string;
  field: 'email' | 'username';
}
```

### 500 Internal Server Error
Server error while updating user.

```typescript
interface UserUpdateServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
