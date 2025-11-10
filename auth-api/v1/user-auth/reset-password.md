# POST /v1/user-auth/reset-password

Reset user password using token from reset email.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface ResetPasswordRequest {
  token: string; // Token from password reset email
  newPassword: string;
  confirmPassword: string;
}
```

## Response Bodies

### 200 OK
Password successfully reset.

```typescript
interface ResetPasswordSuccessResponse {
  success: true;
  message: string;
  data: {
    email: string;
    resetAt: string; // ISO timestamp
    allSessionsInvalidated: boolean;
  };
}
```

### 400 Bad Request
Invalid input or passwords don't match.

```typescript
interface ResetPasswordBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Invalid, expired, or already used token.

```typescript
interface ResetPasswordUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_token' | 'token_expired' | 'token_used';
}
```

### 422 Unprocessable Entity
Password doesn't meet security requirements.

```typescript
interface ResetPasswordValidationResponse {
  success: false;
  message: string;
  passwordRequirements: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
    met: string[];
    unmet: string[];
  };
}
```

### 500 Internal Server Error
Server error during password reset.

```typescript
interface ResetPasswordServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
