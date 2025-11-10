# POST /v1/token/refresh

Refresh an expired access token using a valid refresh token (for both user and device authentication).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface TokenRefreshRequest {
  refreshToken: string;
  grantType: 'refresh_token';
}
```

## Response Bodies

### 200 OK
New access token successfully generated.

```typescript
interface TokenRefreshSuccessResponse {
  success: true;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string; // New refresh token
    tokenType: 'Bearer';
    expiresIn: number; // seconds
    scope: string;
  };
}
```

### 400 Bad Request
Invalid request format.

```typescript
interface TokenRefreshBadRequestResponse {
  success: false;
  message: string;
  error: 'invalid_request';
  errorDescription: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Invalid or expired refresh token.

```typescript
interface TokenRefreshUnauthorizedResponse {
  success: false;
  message: string;
  error: 'invalid_grant';
  errorDescription: string;
  reason: 'invalid_token' | 'token_expired' | 'token_revoked' | 'token_reused';
}
```

### 500 Internal Server Error
Server error during token refresh.

```typescript
interface TokenRefreshServerErrorResponse {
  success: false;
  message: string;
  error: 'server_error';
  errorDescription?: string;
}
```
