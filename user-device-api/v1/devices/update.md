# PUT /v1/devices/:id

Update device/service information.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface UpdateDeviceRequest {
  name?: string;
  description?: string;
  status?: 'active' | 'inactive' | 'revoked';
  scopes?: string[]; // Update authorized scopes
  ownerId?: string; // Transfer ownership
  metadata?: Record<string, any>;
}
```

## Response Bodies

### 200 OK
Device successfully updated.

```typescript
interface UpdateDeviceSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      clientId: string;
      name: string;
      status: 'active' | 'inactive' | 'revoked';
      scopes: string[];
      updatedAt: string;
    };
    scopesChanged: boolean;
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface UpdateDeviceBadRequestResponse {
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
interface UpdateDeviceUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions or unauthorized scopes.

```typescript
interface UpdateDeviceForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'unauthorized_scopes' | 'cannot_reactivate_revoked';
  requiredPermission?: 'devices:update';
  unauthorizedScopes?: string[];
}
```

### 404 Not Found
Device not found.

```typescript
interface UpdateDeviceNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Device name already taken.

```typescript
interface UpdateDeviceConflictResponse {
  success: false;
  message: string;
  conflictField: 'name';
}
```

### 500 Internal Server Error
Server error while updating device.

```typescript
interface UpdateDeviceServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
