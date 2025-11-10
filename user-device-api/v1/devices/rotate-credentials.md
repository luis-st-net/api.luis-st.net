# POST /v1/devices/:id/rotate-credentials

Rotate device credentials (client secret, certificate, or JWT key).

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface RotateCredentialsRequest {
  credentialType: 'client_secret' | 'certificate' | 'jwt_key';
  certificate?: {
    pem: string; // New X.509 certificate in PEM format (if rotating certificate)
  };
  jwtPublicKey?: {
    algorithm: 'RS256' | 'RS384' | 'RS512' | 'ES256' | 'ES384' | 'ES512';
    publicKey: string; // New public key in PEM format (if rotating JWT key)
  };
  gracePeriodSeconds?: number; // Grace period to keep old credential valid (default: 300)
}
```

## Response Bodies

### 200 OK
Credentials successfully rotated.

```typescript
interface RotateCredentialsSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
    };
    newCredential: {
      clientSecret?: string; // ONLY if rotating client_secret - store securely!
      certificateFingerprint?: string; // If rotating certificate
      jwtKeyFingerprint?: string; // If rotating JWT key
    };
    oldCredentialValidUntil: string; // ISO timestamp
    rotatedAt: string;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface RotateCredentialsBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  reason?: 'invalid_certificate' | 'invalid_jwt_key' | 'mismatched_auth_method';
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface RotateCredentialsUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to rotate credentials.

```typescript
interface RotateCredentialsForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'devices:manage_credentials';
}
```

### 404 Not Found
Device not found.

```typescript
interface RotateCredentialsNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while rotating credentials.

```typescript
interface RotateCredentialsServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
