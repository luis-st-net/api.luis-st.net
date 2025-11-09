# POST /api/v1/auth/verify-email

Verify user's email address using the verification token sent via email.

## Query Parameters

```typescript
interface QueryParameters {
  token?: string; // Verification token (can also be in request body)
}
```

## Request Body

```typescript
interface VerifyEmailRequest {
  token?: string; // Verification token (can also be in query params)
  email?: string; // Optional, for additional validation
}
```

## Response Bodies

### 200 OK
Email successfully verified.

```typescript
interface VerifyEmailSuccessResponse {
  success: true;
  message: string;
  data: {
    email: string;
    verifiedAt: string;
  };
}
```

### 400 Bad Request
Invalid or missing verification token.

```typescript
interface VerifyEmailBadRequestResponse {
  success: false;
  message: string;
  reason: 'invalid_token' | 'missing_token';
}
```

### 410 Gone
Verification token has expired.

```typescript
interface VerifyEmailExpiredResponse {
  success: false;
  message: string;
  data: {
    canResend: boolean;
  };
}
```

### 409 Conflict
Email already verified.

```typescript
interface VerifyEmailConflictResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during email verification.

```typescript
interface VerifyEmailServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
