# POST /v1/device-auth/client-credentials

Authenticate a device/service using client ID and client secret (OAuth 2.0 Client Credentials flow).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface ClientCredentialsRequest {
  clientId: string;
  clientSecret: string;
  scope?: string; // Space-separated list of requested scopes
  grantType: 'client_credentials';
}
```

## Response Bodies

### 200 OK
Device successfully authenticated.

```typescript
interface ClientCredentialsSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
      type: 'service' | 'application' | 'integration';
    };
    accessToken: string;
    tokenType: 'Bearer';
    expiresIn: number; // seconds
    scope: string; // Granted scopes (may differ from requested)
  };
}
```

### 400 Bad Request
Invalid request format or missing required fields.

```typescript
interface ClientCredentialsBadRequestResponse {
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
Invalid client credentials.

```typescript
interface ClientCredentialsUnauthorizedResponse {
  success: false;
  message: string;
  error: 'invalid_client';
  errorDescription: string;
  reason: 'invalid_credentials' | 'client_disabled' | 'client_revoked';
}
```

### 403 Forbidden
Client doesn't have permission to access requested scope.

```typescript
interface ClientCredentialsForbiddenResponse {
  success: false;
  message: string;
  error: 'invalid_scope';
  errorDescription: string;
  requestedScope: string;
  allowedScopes: string[];
}
```

### 429 Too Many Requests
Rate limit exceeded.

```typescript
interface ClientCredentialsRateLimitResponse {
  success: false;
  message: string;
  error: 'rate_limit_exceeded';
  retryAfter: number; // seconds
}
```

### 500 Internal Server Error
Server error during authentication.

```typescript
interface ClientCredentialsServerErrorResponse {
  success: false;
  message: string;
  error: 'server_error';
  errorDescription?: string;
}
```
