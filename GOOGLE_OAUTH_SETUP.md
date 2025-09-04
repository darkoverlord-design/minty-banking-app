# Google OAuth Setup Guide

This app now includes Google OAuth authentication using expo-auth-session. Follow these steps to configure it:

## 1. Google Cloud Console Setup

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API and Google OAuth2 API
4. Go to "Credentials" and create an "OAuth 2.0 Client ID"
5. For application type, select "Web application" (for Expo development)
6. Add authorized redirect URIs:
   - For development: `https://auth.expo.io/@your-expo-username/your-app-slug`
   - For standalone apps: your custom scheme URI

## 2. Update Configuration

In `/contexts/AuthContext.tsx`, replace the placeholder values:

```typescript
const [request, response, promptAsync] = useAuthRequest(
  {
    clientId: 'YOUR_ACTUAL_GOOGLE_CLIENT_ID', // Replace this
    scopes: ['openid', 'profile', 'email'],
    redirectUri: makeRedirectUri({
      scheme: 'your-actual-app-scheme', // Replace this with your app scheme
    }),
  },
  discovery
);
```

## 3. App Configuration

Update your `app.json` or `app.config.js` to include your app scheme:

```json
{
  "expo": {
    "scheme": "your-app-scheme"
  }
}
```

## 4. Testing

- The app includes both email/password authentication and Google OAuth
- Use the existing demo credentials: `sarah.johnson@email.com` / `password`
- Or tap "Continue with Google" to test OAuth flow

## 5. Features Implemented

✅ Google OAuth authentication with expo-auth-session
✅ User profile data retrieval (name, email, picture)
✅ Seamless integration with existing authentication system
✅ Support for both email and Google login providers
✅ Updated User interface to include Google profile data

## Security Notes

- Client ID should be stored securely (consider using expo-constants for production)
- The redirect URI must match exactly with what's configured in Google Cloud Console
- For production apps, implement proper token refresh and storage