# POST /api/v1/auth/logout

Logout the current user by invalidating their access and refresh tokens.

## Query Parameters

```typescript
interface QueryParameters {
  allDevices?: boolean; // If true, logout from all devices
}
```

## Request Body

```typescript
interface LogoutRequest {
  refreshToken?: string; // Optional, can also be sent as cookie
}
```

## Response Bodies

### 200 OK
User successfully logged out.

```typescript
interface LogoutSuccessResponse {
  success: true;
  message: string;
  data: {
    loggedOutDevices: number;
  };
}
```

### 401 Unauthorized
No valid authentication token provided.

```typescript
interface LogoutUnauthorizedResponse {
  success: false;
  message: string;
}
```

### 500 Internal Server Error
Server error during logout.

```typescript
interface LogoutServerErrorResponse {
  success: false;
  message: string;
  error?: string;
}
```
