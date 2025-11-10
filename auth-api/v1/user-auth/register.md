# POST /v1/user-auth/register

Register a new user account for website/application access.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UserRegisterRequest {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  acceptedTerms: boolean;
}
```

## Response Bodies

### 201 Created
User successfully registered.

```typescript
interface UserRegisterSuccessResponse {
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
    verificationEmailSent: boolean;
    verificationRequired: boolean;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface UserRegisterBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 409 Conflict
Email or username already exists.

```typescript
interface UserRegisterConflictResponse {
  success: false;
  message: string;
  conflictField: 'email' | 'username';
  value: string;
}
```

### 422 Unprocessable Entity
Password doesn't meet security requirements.

```typescript
interface UserRegisterValidationResponse {
  success: false;
  message: string;
  passwordRequirements: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    met: string[]; // Requirements that were met
    unmet: string[]; // Requirements that were not met
  };
}
```

### 500 Internal Server Error
Server error during registration.

```typescript
interface UserRegisterServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
