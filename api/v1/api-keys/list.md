# GET /api/v1/api-keys

List all API keys for the authenticated user.

## Query Parameters

```typescript
interface QueryParameters {
  includeRevoked?: boolean; // Include revoked API keys
  sortBy?: 'createdAt' | 'lastUsedAt' | 'expiresAt'; // Default: 'createdAt'
  sortOrder?: 'asc' | 'desc'; // Default: 'desc'
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
Successfully retrieved API keys list.

```typescript
interface ApiKeysListSuccessResponse {
  success: true;
  message: string;
  data: {
    apiKeys: Array<{
      id: string;
      name: string;
      keyPrefix: string; // First 8 characters of the key for identification
      active: boolean;
      scopes: string[]; // Permissions granted to this key
      createdAt: string;
      lastUsedAt?: string;
      expiresAt?: string;
      revokedAt?: string;
    }>;
    totalCount: number;
    activeCount: number;
  };
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface ApiKeysListUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while retrieving API keys.

```typescript
interface ApiKeysListServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
