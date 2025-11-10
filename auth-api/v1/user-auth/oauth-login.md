# GET /v1/user-auth/oauth/{provider}/login

Initiate OAuth login flow with external provider (Google, GitHub, Microsoft, etc.).

## Query Parameters

```typescript
interface QueryParameters {
  redirectUri?: string; // Where to redirect after successful authentication
  state?: string; // Optional state parameter for CSRF protection
}
```

## Request Body

```typescript
// No request body (GET request)
```

## Response Bodies

### 302 Found
Redirect to OAuth provider's authorization page.

```typescript
interface OAuthLoginRedirectResponse {
  // HTTP 302 redirect to provider's authorization URL
  // Headers:
  Location: string; // OAuth provider authorization URL with parameters
}
```

### 400 Bad Request
Invalid provider or redirect URI.

```typescript
interface OAuthLoginBadRequestResponse {
  success: false;
  message: string;
  reason: 'invalid_provider' | 'invalid_redirect_uri';
  supportedProviders?: string[];
}
```

### 500 Internal Server Error
Server error during OAuth initiation.

```typescript
interface OAuthLoginServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
