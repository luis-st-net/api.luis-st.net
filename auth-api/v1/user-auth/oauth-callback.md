# GET /v1/user-auth/oauth/{provider}/callback

Handle OAuth provider callback and complete authentication.

## Query Parameters

```typescript
interface QueryParameters {
  code: string; // Authorization code from OAuth provider
  state?: string; // State parameter for CSRF validation
  error?: string; // Error from OAuth provider (if authorization denied)
  error_description?: string; // Error description from provider
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 200 OK
User successfully authenticated via OAuth.

```typescript
interface OAuthCallbackSuccessResponse {
  success: true;
  message: string;
  data: {
    user: {
      id: string;
      email: string;
      username: string;
      firstName?: string;
      lastName?: string;
      profileImage?: string;
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
      tokenType: 'Bearer';
    };
    isNewUser: boolean; // True if this was first time login
    provider: string; // OAuth provider name
  };
}
```

### 400 Bad Request
Invalid callback parameters or state mismatch.

```typescript
interface OAuthCallbackBadRequestResponse {
  success: false;
  message: string;
  reason: 'missing_code' | 'state_mismatch' | 'invalid_provider';
}
```

### 401 Unauthorized
OAuth authorization denied or provider error.

```typescript
interface OAuthCallbackUnauthorizedResponse {
  success: false;
  message: string;
  reason: 'authorization_denied' | 'invalid_code' | 'provider_error';
  providerError?: string;
}
```

### 409 Conflict
Email from OAuth provider already exists with different authentication method.

```typescript
interface OAuthCallbackConflictResponse {
  success: false;
  message: string;
  email: string;
  existingAuthMethod: 'password' | 'oauth';
  existingProvider?: string;
}
```

### 500 Internal Server Error
Server error during OAuth callback processing.

```typescript
interface OAuthCallbackServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
