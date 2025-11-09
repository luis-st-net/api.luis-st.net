# POST /api/v1/auth/reset-password

Reset user password using the token received via email.

## Query Parameters

```typescript
interface QueryParameters {
  token?: string; // Reset token (can also be in request body)
}
```

## Request Body

```typescript
interface ResetPasswordRequest {
  token?: string; // Reset token (can also be in query params)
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
    resetAt: string;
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
Invalid or expired reset token.

```typescript
interface ResetPasswordUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_token' | 'token_expired' | 'token_already_used';
}
```

### 422 Unprocessable Entity
Password doesn't meet security requirements.

```typescript
interface ResetPasswordValidationResponse {
  success: false;
  message: string;
  requirements: {
    minLength: number;
    requireUppercase: boolean;
    requireLowercase: boolean;
    requireNumbers: boolean;
    requireSpecialChars: boolean;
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
