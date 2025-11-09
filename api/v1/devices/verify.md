# POST /api/v1/devices/:id/verify

Verify a device using a verification code sent via email or SMS.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface VerifyDeviceRequest {
  verificationCode: string;
  method: 'email' | 'sms' | 'totp';
}
```

## Response Bodies

### 200 OK
Device successfully verified.

```typescript
interface DeviceVerifySuccessResponse {
  success: true;
  message: string;
  data: {
    device: {
      id: string;
      name: string;
      verified: boolean;
      verifiedAt: string;
    };
  };
}
```

### 400 Bad Request
Invalid verification code or method.

```typescript
interface DeviceVerifyBadRequestResponse {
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
interface DeviceVerifyUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Verification code incorrect or expired.

```typescript
interface DeviceVerifyForbiddenResponse {
  success: false;
  message: string;
  reason: 'incorrect_code' | 'code_expired' | 'too_many_attempts';
  attemptsRemaining?: number;
}
```

### 404 Not Found
Device not found.

```typescript
interface DeviceVerifyNotFoundResponse {
  success: false;
  message: string;
}
```

### 409 Conflict
Device already verified.

```typescript
interface DeviceVerifyConflictResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during device verification.

```typescript
interface DeviceVerifyServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
