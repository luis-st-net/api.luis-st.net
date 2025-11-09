# POST /api/v1/devices

Register a new device for the authenticated user.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface RegisterDeviceRequest {
  name: string;
  type: 'mobile' | 'desktop' | 'tablet' | 'watch' | 'tv' | 'other';
  deviceInfo?: {
    os?: string;
    osVersion?: string;
    browser?: string;
    browserVersion?: string;
    model?: string;
  };
  publicKey?: string; // For device-to-device encryption
}
```

## Response Bodies

### 201 Created
Device successfully registered.

```typescript
interface RegisterDeviceSuccessResponse {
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
      createdAt: string;
      expiresAt?: string;
    };
    verificationRequired: boolean;
    verificationMethod?: 'email' | 'sms' | 'totp';
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface RegisterDeviceBadRequestResponse {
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
interface RegisterDeviceUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Device with this name already exists for user or maximum device limit reached.

```typescript
interface RegisterDeviceConflictResponse {
  success: false;
  message: string;
  reason: 'duplicate_name' | 'device_limit_reached';
  currentDeviceCount?: number;
  maxDeviceCount?: number;
}
```

### 500 Internal Server Error
Server error during device registration.

```typescript
interface RegisterDeviceServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
