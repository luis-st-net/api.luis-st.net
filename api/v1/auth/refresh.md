# POST /api/v1/auth/refresh

Refresh an expired access token using a valid refresh token.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface RefreshRequest {
  refreshToken: string; // Can also be sent as cookie
}
```

## Response Bodies

### 200 OK
New access token successfully generated.

```typescript
interface RefreshSuccessResponse {
  success: true;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    tokenType: 'Bearer';
  };
}
```

### 401 Unauthorized
Invalid or expired refresh token.

```typescript
interface RefreshUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_token' | 'token_expired' | 'token_revoked';
}
```

### 400 Bad Request
Missing refresh token.

```typescript
interface RefreshBadRequestResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during token refresh.

```typescript
interface RefreshServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
