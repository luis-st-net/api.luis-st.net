# PUT /api/v1/devices/:id

Update device information. Users can update their own devices; admin permission required for other users' devices.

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
  active?: boolean;
  deviceInfo?: {
    os?: string;
    osVersion?: string;
    browser?: string;
    browserVersion?: string;
    model?: string;
  };
}
```

## Response Bodies

### 200 OK
Device successfully updated.

```typescript
interface DeviceUpdateSuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      userId: string;
      name: string;
      type: string;
      verified: boolean;
      active: boolean;
      updatedAt: string;
    };
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface DeviceUpdateBadRequestResponse {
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
interface DeviceUpdateUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Insufficient permissions to update this device.

```typescript
interface DeviceUpdateForbiddenResponse {
  success: false;
  message: string;
  requiredPermission: string;
}
```

### 404 Not Found
Device not found.

```typescript
interface DeviceUpdateNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Device name already exists for this user.

```typescript
interface DeviceUpdateConflictResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while updating device.

```typescript
interface DeviceUpdateServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
