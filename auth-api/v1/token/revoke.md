# POST /v1/token/revoke

Revoke an access or refresh token (RFC 7009).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface TokenRevokeRequest {
  token: string; // Token to revoke (access or refresh)
  tokenTypeHint?: 'access_token' | 'refresh_token'; // Optional hint about token type
}
```

## Response Bodies

### 200 OK
Token successfully revoked or already invalid (always returns 200 per RFC 7009).

```typescript
interface TokenRevokeSuccessResponse {
  success: true;
  message: string;
  data: {
    revoked: boolean;
    tokenType?: 'access_token' | 'refresh_token';
  };
}
```

### 400 Bad Request
Invalid request format.

```typescript
interface TokenRevokeBadRequestResponse {
  success: false;
  message: string;
  error: 'invalid_request';
  errorDescription: string;
}
```

### 401 Unauthorized
Client authentication failed (if client credentials required).

```typescript
interface TokenRevokeUnauthorizedResponse {
  success: false;
  message: string;
  error: 'invalid_client';
  errorDescription: string;
}
```

### 500 Internal Server Error
Server error during token revocation.

```typescript
interface TokenRevokeServerErrorResponse {
  success: false;
  message: string;
  error: 'server_error';
  errorDescription?: string;
}
```
