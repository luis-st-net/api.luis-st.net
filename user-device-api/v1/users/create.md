# POST /v1/users

Create a new user account (admin operation, different from registration).

## Query Parameters

```typescript
interface QueryParameters {
  sendWelcomeEmail?: boolean; // Send welcome/setup email to user
}
```

## Request Body

```typescript
interface CreateUserRequest {
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  password?: string; // Optional, can be set via welcome email
  status?: 'active' | 'inactive'; // Default: 'active'
  emailVerified?: boolean; // Default: false
  roleIds?: string[]; // Assign roles to user
  metadata?: Record<string, any>;
}
```

## Response Bodies

### 201 Created
User successfully created.

```typescript
interface CreateUserSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      status: 'active' | 'inactive';
      emailVerified: boolean;
      createdAt: string;
    };
    setupRequired: boolean; // True if password not set
    welcomeEmailSent: boolean;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface CreateUserBadRequestResponse {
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
interface CreateUserUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to create users.

```typescript
interface CreateUserForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'users:create';
}
```

### 409 Conflict
Email or username already exists.

```typescript
interface CreateUserConflictResponse {
  success: false;
  message: string;
  conflictField: 'email' | 'username';
  value: string;
}
```

### 500 Internal Server Error
Server error during user creation.

```typescript
interface CreateUserServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
