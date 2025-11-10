# POST /v1/device-auth/jwt-bearer

Authenticate a device/service using a signed JWT token (OAuth 2.0 JWT Bearer flow).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface JwtBearerRequest {
  grantType: 'urn:ietf:params:oauth:grant-type:jwt-bearer';
  assertion: string; // Signed JWT token
  scope?: string; // Space-separated list of requested scopes
}
```

## Response Bodies

### 200 OK
Device successfully authenticated via JWT.

```typescript
interface JwtBearerSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
      type: 'service' | 'application' | 'integration';
    };
    jwtClaims: {
      iss: string; // Issuer
      sub: string; // Subject (client ID)
      aud: string; // Audience
      exp: number; // Expiration timestamp
      iat: number; // Issued at timestamp
      jti?: string; // JWT ID
    };
    accessToken: string;
    tokenType: 'Bearer';
    expiresIn: number; // seconds
    scope: string;
  };
}
```

### 400 Bad Request
Invalid request format or malformed JWT.

```typescript
interface JwtBearerBadRequestResponse {
  success: false;
  message: string;
  error: 'invalid_request';
  errorDescription: string;
  reason: 'missing_assertion' | 'invalid_jwt_format' | 'invalid_grant_type';
}
```

### 401 Unauthorized
JWT signature verification failed or invalid claims.

```typescript
interface JwtBearerUnauthorizedResponse {
  success: false;
  message: string;
  error: 'invalid_grant';
  errorDescription: string;
  reason: 'invalid_signature' | 'jwt_expired' | 'invalid_issuer' | 'invalid_subject' | 'invalid_audience' | 'jwt_not_yet_valid' | 'jwt_used' | 'unknown_client';
  expiredAt?: string; // ISO timestamp if jwt_expired
}
```

### 403 Forbidden
JWT valid but client doesn't have permission.

```typescript
interface JwtBearerForbiddenResponse {
  success: false;
  message: string;
  error: 'invalid_scope';
  errorDescription: string;
  reason: 'client_disabled' | 'insufficient_permissions';
  requestedScope: string;
  allowedScopes: string[];
}
```

### 429 Too Many Requests
Rate limit exceeded.

```typescript
interface JwtBearerRateLimitResponse {
  success: false;
  message: string;
  error: 'rate_limit_exceeded';
  retryAfter: number; // seconds
}
```

### 500 Internal Server Error
Server error during authentication.

```typescript
interface JwtBearerServerErrorResponse {
  success: false;
  message: string;
  error: 'server_error';
  errorDescription?: string;
}
```
