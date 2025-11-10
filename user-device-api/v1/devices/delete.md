# DELETE /v1/devices/:id

Delete/revoke a device/service.

## Query Parameters

```typescript
interface QueryParameters {
  revokeTokens?: boolean; // Revoke all active tokens for this device (default: true)
}
```

## Request Body

```typescript
// No request body (DELETE request)
```

## Response Bodies

### 200 OK
Device successfully deleted/revoked.

```typescript
interface DeleteDeviceSuccessResponse {
  success: true;
  message: string;
  data: {
    deviceId: string;
    clientId: string;
    revokedAt: string;
    tokensRevoked: number;
  };
}
```

### 400 Bad Request
Invalid device ID or query parameters.

```typescript
interface DeleteDeviceBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeleteDeviceUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to delete devices.

```typescript
interface DeleteDeviceForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: 'devices:delete';
}
```

### 404 Not Found
Device not found or already deleted.

```typescript
interface DeleteDeviceNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while deleting device.

```typescript
interface DeleteDeviceServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
