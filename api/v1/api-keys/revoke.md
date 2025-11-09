# DELETE /api/v1/api-keys/:id

Revoke (delete) an API key. The key will immediately become invalid.

## Query Parameters

```typescript
interface QueryParameters {
  // No query parameters
}
```

## Request Body

```typescript
// No request body (DELETE request)
```

## Response Bodies

### 200 OK
API key successfully revoked.

```typescript
interface RevokeApiKeySuccessResponse {
  success: true;
  message: string;
  data: {
    apiKeyId: string;
    name: string;
    keyPrefix: string;
    revokedAt: string;
  };
}
```

### 400 Bad Request
Invalid API key ID.

```typescript
interface RevokeApiKeyBadRequestResponse {
  success: false;
  message: string;
}
```

### 401 Unauthorized
Not authenticated.

```typescript
interface RevokeApiKeyUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 403 Forbidden
Attempting to revoke another user's API key.

```typescript
interface RevokeApiKeyForbiddenResponse {
  success: false;
  message: string;
}
```

### 404 Not Found
API key not found or already revoked.

```typescript
interface RevokeApiKeyNotFoundResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error while revoking API key.

```typescript
interface RevokeApiKeyServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
