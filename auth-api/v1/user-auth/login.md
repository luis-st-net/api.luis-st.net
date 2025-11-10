# POST /v1/user-auth/login

Authenticate a user (person) with email/username and password for website/application access.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UserLoginRequest {
  emailOrUsername: string;
  password: string;
  rememberMe?: boolean;
}
```

## Response Bodies

### 200 OK
User successfully authenticated.

```typescript
interface UserLoginSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number; // seconds
      tokenType: 'Bearer';
    };
    sessionId: string;
  };
}
```

### 400 Bad Request
Invalid input data.

```typescript
interface UserLoginBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Invalid credentials or account not verified.

```typescript
interface UserLoginUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_credentials' | 'email_not_verified' | 'account_disabled';
}
```

### 429 Too Many Requests
Too many failed login attempts.

```typescript
interface UserLoginRateLimitResponse {
  success: false;
  message: string;
  retryAfter: number; // seconds
  lockedUntil: string; // ISO timestamp
}
```

### 500 Internal Server Error
Server error during authentication.

```typescript
interface UserLoginServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
