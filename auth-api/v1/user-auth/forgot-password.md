# POST /v1/user-auth/forgot-password

Request a password reset link via email.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface ForgotPasswordRequest {
  email: string;
}
```

## Response Bodies

### 200 OK
Password reset email sent (always returns 200 for security, even if email doesn't exist).

```typescript
interface ForgotPasswordSuccessResponse {
  success: true;
  message: string;
  data: {
    email: string;
    resetLinkValidFor: number; // seconds
  };
}
```

### 400 Bad Request
Invalid email format.

```typescript
interface ForgotPasswordBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 429 Too Many Requests
Too many password reset requests.

```typescript
interface ForgotPasswordRateLimitResponse {
  success: false;
  message: string;
  retryAfter: number; // seconds
}
```

### 500 Internal Server Error
Server error during password reset request.

```typescript
interface ForgotPasswordServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
