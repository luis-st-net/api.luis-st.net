# POST /api/v1/auth/register

Register a new user account with email and password.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface RegisterRequest {
  email: string;
  password: string;
  username: string;
  firstName?: string;
  lastName?: string;
}
```

## Response Bodies

### 201 Created
User successfully registered and verification email sent.

```typescript
interface RegisterSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      emailVerified: boolean;
      createdAt: string;
    };
    requiresEmailVerification: boolean;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface RegisterBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 409 Conflict
User with this email or username already exists.

```typescript
interface RegisterConflictResponse {
  success: false;
  message: string;
  field: 'email' | 'username';
}
```

### 500 Internal Server Error
Server error during registration.

```typescript
interface RegisterServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
