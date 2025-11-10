# POST /v1/devices

Register a new device/service for authentication.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface CreateDeviceRequest {
  name: string;
  description?: string;
  type: 'service' | 'application' | 'integration';
  authMethod: 'client_secret' | 'certificate' | 'jwt_bearer'; // Primary auth method
  scopes: string[]; // Requested scopes/permissions
  ownerId?: string; // User ID who owns this device
  certificate?: {
    pem: string; // X.509 certificate in PEM format (if using certificate auth)
  };
  jwtPublicKey?: {
    algorithm: 'RS256' | 'RS384' | 'RS512' | 'ES256' | 'ES384' | 'ES512';
    publicKey: string; // Public key in PEM format (if using JWT auth)
  };
  metadata?: Record<string, any>;
}
```

## Response Bodies

### 201 Created
Device successfully created.

```typescript
interface CreateDeviceSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      clientSecret?: string; // ONLY returned if authMethod is client_secret - store securely!
      name: string;
      type: 'service' | 'application' | 'integration';
      status: 'active';
      scopes: string[];
      createdAt: string;
    };
    authMethod: 'client_secret' | 'certificate' | 'jwt_bearer';
    warning?: string; // Warning to store credentials securely
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface CreateDeviceBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface CreateDeviceUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or unauthorized scopes requested.

```typescript
interface CreateDeviceForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'unauthorized_scopes' | 'device_limit_reached';
  requiredPermission?: 'devices:create';
  unauthorizedScopes?: string[];
}
```

### 409 Conflict
Device name already exists.

```typescript
interface CreateDeviceConflictResponse {
  success: false;
  message: string;
  conflictField: 'name';
}
```

### 500 Internal Server Error
Server error during device creation.

```typescript
interface CreateDeviceServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
