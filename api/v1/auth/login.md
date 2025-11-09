# POST /api/v1/auth/login

Authenticate a user with email/username and password, returning access and refresh tokens.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface LoginRequest {
  emailOrUsername: string;
  password: string;
  rememberMe?: boolean;
  deviceId?: string;
  deviceName?: string;
}
```

## Response Bodies

### 200 OK
User successfully authenticated.

```typescript
interface LoginSuccessResponse {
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
      permissions: string[];
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
      tokenType: 'Bearer';
    };
    device?: {
      id: string;
      name: string;
      verified: boolean;
    };
  };
}
```

### 401 Unauthorized
Invalid credentials or unverified email.

```typescript
interface LoginUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_credentials' | 'email_not_verified' | 'account_locked';
}
```

### 400 Bad Request
Invalid input data.

```typescript
interface LoginBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 429 Too Many Requests
Too many failed login attempts.

```typescript
interface LoginRateLimitResponse {
  success: false;
  message: string;
  retryAfter: number;
}
```

### 500 Internal Server Error
Server error during authentication.

```typescript
interface LoginServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
