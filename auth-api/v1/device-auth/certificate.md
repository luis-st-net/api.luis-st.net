# POST /v1/device-auth/certificate

Authenticate a device/service using X.509 client certificate (mutual TLS).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface CertificateAuthRequest {
  clientId: string; // Device/service client ID
  // Note: Client certificate is provided via TLS handshake, not in body
  scope?: string; // Space-separated list of requested scopes
}
```

## Response Bodies

### 200 OK
Device successfully authenticated via certificate.

```typescript
interface CertificateAuthSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
      type: 'service' | 'application' | 'integration';
    };
    certificate: {
      subject: string;
      issuer: string;
      serialNumber: string;
      notBefore: string; // ISO timestamp
      notAfter: string; // ISO timestamp
      fingerprint: string;
    };
    accessToken: string;
    tokenType: 'Bearer';
    expiresIn: number; // seconds
    scope: string;
  };
}
```

### 400 Bad Request
Invalid request or missing client certificate.

```typescript
interface CertificateAuthBadRequestResponse {
  success: false;
  message: string;
  reason: 'missing_certificate' | 'invalid_request' | 'missing_client_id';
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Certificate validation failed or not authorized.

```typescript
interface CertificateAuthUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'invalid_certificate' | 'certificate_expired' | 'certificate_revoked' | 'untrusted_issuer' | 'client_not_found';
  certificateFingerprint?: string;
}
```

### 403 Forbidden
Certificate valid but client doesn't have permission.

```typescript
interface CertificateAuthForbiddenResponse {
  success: false;
  message: string;
  reason: 'client_disabled' | 'invalid_scope' | 'certificate_not_registered';
  allowedScopes?: string[];
}
```

### 429 Too Many Requests
Rate limit exceeded.

```typescript
interface CertificateAuthRateLimitResponse {
  success: false;
  message: string;
  retryAfter: number; // seconds
}
```

### 500 Internal Server Error
Server error during authentication.

```typescript
interface CertificateAuthServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
