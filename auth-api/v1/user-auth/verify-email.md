# POST /v1/user-auth/verify-email

Verify user's email address using verification token.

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
    verifiedAt: string; // ISO timestamp
    userId: string;
  };
}
```

### 400 Bad Request
Missing or invalid token.

```typescript
interface VerifyEmailBadRequestResponse {
  success: false;
  message: string;
  reason: 'missing_token' | 'invalid_token_format';
}
```

### 401 Unauthorized
Invalid or expired verification token.

```typescript
interface VerifyEmailUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_token' | 'token_expired';
  canRequestNew: boolean;
}
```

### 409 Conflict
Email already verified.

```typescript
interface VerifyEmailConflictResponse {
  success: false;
  message: string;
  verifiedAt: string; // ISO timestamp of when it was originally verified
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
