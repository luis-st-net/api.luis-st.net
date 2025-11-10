# GET /v1/devices/:id

Get detailed information about a specific device/service.

## Query Parameters

```typescript
interface QueryParameters {
  includeCredentials?: boolean; // Include credential metadata (not secrets)
  includeScopes?: boolean; // Include authorized scopes
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved device information.

```typescript
interface DeviceGetSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
      description?: string;
      type: 'service' | 'application' | 'integration';
      status: 'active' | 'inactive' | 'revoked';
      ownerId?: string;
      ownerEmail?: string;
      createdAt: string;
      updatedAt: string;
      lastUsedAt?: string;
      metadata?: Record<string, any>;
    };
    credentials?: {
      hasClientSecret: boolean;
      hasCertificate: boolean;
      certificateExpiry?: string;
      hasJwtKey: boolean;
      jwtKeyAlgorithm?: string;
    };
    scopes?: string[];
  };
}
```

### 400 Bad Request
Invalid device ID format.

```typescript
interface DeviceGetBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeviceGetUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to view this device.

```typescript
interface DeviceGetForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'devices:read';
}
```

### 404 Not Found
Device not found.

```typescript
interface DeviceGetNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving device.

```typescript
interface DeviceGetServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
