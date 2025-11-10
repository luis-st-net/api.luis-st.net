# POST /v1/user-auth/logout

Logout the current user session and invalidate tokens.

## Query Parameters

```typescript
interface QueryParameters {
  allSessions?: boolean; // Logout from all active sessions
}
```

## Request Body

```typescript
interface UserLogoutRequest {
  refreshToken?: string; // Optional, can be retrieved from cookie
}
```

## Response Bodies

### 200 OK
User successfully logged out.

```typescript
interface UserLogoutSuccessResponse {
  success: true;
  message: string;
  data: {
    sessionsTerminated: number;
  };
}
```

### 401 Unauthorized
Invalid or missing authentication token.

```typescript
interface UserLogoutUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during logout.

```typescript
interface UserLogoutServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
