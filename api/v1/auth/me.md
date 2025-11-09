# GET /api/v1/auth/me

Get the currently authenticated user's profile information.

## Query Parameters

```typescript
interface QueryParameters {
  includeDevices?: boolean; // Include user's registered devices
  includePermissions?: boolean; // Include detailed permissions
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved user information.

```typescript
interface MeSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      emailVerified: boolean;
      role: string;
      permissions: string[];
      createdAt: string;
      updatedAt: string;
      lastLoginAt?: string;
    };
    devices?: Array<{
      id: string;
      name: string;
      verified: boolean;
      lastUsedAt: string;
    }>;
    detailedPermissions?: Array<{
      id: string;
      name: string;
      description: string;
      resource: string;
      action: string;
    }>;
  };
}
```

### 401 Unauthorized
No valid authentication token provided or token expired.

```typescript
interface MeUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'missing_token' | 'invalid_token' | 'token_expired';
}
```

### 500 Internal Server Error
Server error while retrieving user information.

```typescript
interface MeServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
