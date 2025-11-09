# DELETE /api/v1/devices/:id

Delete (revoke) a device. Users can delete their own devices; admin permission required for other users' devices.

## Query Parameters

```typescript
interface QueryParameters {
  revokeSessions?: boolean; // Revoke all active sessions on this device (default: true)
}
```

## Request Body

```typescript
// No request body (DELETE request)
```

## Response Bodies

### 200 OK
Device successfully deleted.

```typescript
interface DeviceDeleteSuccessResponse {
  success: true;
  message: string;
  data: {
    deviceId: string;
    deletedAt: string;
    sessionsRevoked: number;
  };
}
```

### 400 Bad Request
Invalid device ID or query parameters.

```typescript
interface DeviceDeleteBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface DeviceDeleteUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to delete this device or attempting to delete last verified device.

```typescript
interface DeviceDeleteForbiddenResponse {
  success: false;
  message: string;
  reason: 'insufficient_permissions' | 'last_verified_device';
}
```

### 404 Not Found
Device not found or already deleted.

```typescript
interface DeviceDeleteNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while deleting device.

```typescript
interface DeviceDeleteServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
