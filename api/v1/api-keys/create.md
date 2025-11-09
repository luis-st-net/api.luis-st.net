# POST /api/v1/api-keys

Create a new API key for programmatic access.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
interface CreateApiKeyRequest {
  name: string;
  scopes: string[]; // Permissions for this key (subset of user's permissions)
  expiresInDays?: number; // Expiration in days (default: 365, max: 730)
  rateLimit?: {
    requestsPerHour?: number;
    requestsPerDay?: number;
  };
}
```

## Response Bodies

### 201 Created
API key successfully created.

```typescript
interface CreateApiKeySuccessResponse {
  success: true;
  message: string;
  data: {
    apiKey: {
      id: string;
      name: string;
      key: string; // Full API key - ONLY shown once at creation!
      keyPrefix: string;
      scopes: string[];
      createdAt: string;
      expiresAt?: string;
    };
    warning: string; // Warning to store the key securely
  };
}
```

### 400 Bad Request
Invalid input data or validation error.

```typescript
interface CreateApiKeyBadRequestResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
  invalidScopes?: string[];
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface CreateApiKeyUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Attempting to create key with unauthorized scopes or API key limit reached.

```typescript
interface CreateApiKeyForbiddenResponse {
  success: false;
  message: string;
  reason: 'unauthorized_scopes' | 'api_key_limit_reached';
  currentKeyCount?: number;
  maxKeyCount?: number;
}
```

### 500 Internal Server Error
Server error during API key creation.

```typescript
interface CreateApiKeyServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
