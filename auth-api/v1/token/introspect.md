# POST /v1/token/introspect

Introspect a token to check its validity and retrieve metadata (RFC 7662).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface TokenIntrospectRequest {
  token: string; // Token to introspect
  tokenTypeHint?: 'access_token' | 'refresh_token'; // Optional hint
}
```

## Response Bodies

### 200 OK
Token introspection result (returns 200 even for invalid tokens).

```typescript
interface TokenIntrospectSuccessResponse {
  success: true;
  message: string;
  data: {
    active: boolean; // Whether token is currently active
    scope?: string; // Scope if token is active
    clientId?: string; // Client ID if token is active
    username?: string; // Username if user token and active
    tokenType?: 'access_token' | 'refresh_token';
    exp?: number; // Expiration timestamp
    iat?: number; // Issued at timestamp
    nbf?: number; // Not before timestamp
    sub?: string; // Subject (user ID or client ID)
    aud?: string; // Audience
    iss?: string; // Issuer
    jti?: string; // Token ID
  };
}
```

### 400 Bad Request
Invalid request format.

```typescript
interface TokenIntrospectBadRequestResponse {
  success: false;
  message: string;
  error: 'invalid_request';
  errorDescription: string;
}
```

### 401 Unauthorized
Client authentication failed.

```typescript
interface TokenIntrospectUnauthorizedResponse {
  success: false;
  message: string;
  error: 'invalid_client';
  errorDescription: string;
}
```

### 500 Internal Server Error
Server error during token introspection.

```typescript
interface TokenIntrospectServerErrorResponse {
  success: false;
  message: string;
  error: 'server_error';
  errorDescription?: string;
}
```
