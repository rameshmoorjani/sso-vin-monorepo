# SSO VIN Monorepo

A multi-application Single Sign-On (SSO) system built with React, TypeScript, and AWS Cognito for demonstration. This monorepo contains two applications that communicate via OAuth 2.0.

## 📋 Architecture

```
sso-vin-monorepo/
├── packages/
│   └── shared/              # Shared types, utilities, and constants
├── apps/
│   ├── admin/               # Admin Dashboard (Port 3001)
│   └── vin-details/         # VIN Details Viewer (Port 3002)
└── mock-cognito/            # Mock Cognito server for local testing
```

## 🎯 Key Features

- **OAuth 2.0 SSO Flow**: Seamless single sign-on between applications
- **Mock Cognito**: Local testing without AWS credentials
- **React 18 + TypeScript**: Type-safe applications
- **Vite**: Lightning-fast development and builds
- **Monorepo Structure**: Shared packages with npm workspaces
- **MongoDB Integration**: User and VIN data storage

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (and npm 9+)
- MongoDB (local or connection string)

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd c:\Users\rames\projects\sso-vin-monorepo
   npm install
   ```

2. **Copy environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Update configuration** (if using real AWS):
   - Set `REACT_APP_USE_MOCK_COGNITO=false` in `.env.local`
   - Add your AWS Cognito credentials

### Development Mode (Mock Cognito)

Run both applications simultaneously:

```bash
npm run dev
```

This starts:
- **Admin Dashboard**: http://localhost:3001
- **VIN Details App**: http://localhost:3002

### Testing the SSO Flow

1. Open http://localhost:3001 in your browser
2. Click "Use Demo Credentials" or login manually
3. On the Dashboard, click "View Details" for any vehicle
4. You'll be automatically redirected to http://localhost:3002 with VIN details pre-populated
5. No re-login required! ✨

## 📦 Packages

### `@sso-vin/shared`
Common types and utilities used by all applications:
- Authentication types (`User`, `AuthState`, `TokenPayload`)
- VIN types (`VinDetails`, `MaintenanceRecord`)
- OAuth configuration types
- Token utilities (decode, expiry check, state generation)

**Location**: `packages/shared/`

### `@sso-vin/admin`
Admin Dashboard for managing vehicles:
- User authentication
- Vehicle list view
- SSO redirect functionality
- Authentication context and hooks

**Location**: `apps/admin/`
**URL**: http://localhost:3001

### `@sso-vin/vin-details`
VIN Details viewer accessed via SSO:
- Displays comprehensive vehicle information
- Maintenance history
- Owner details
- Automatic SSO callback handling

**Location**: `apps/vin-details/`
**URL**: http://localhost:3002

## 🔐 SSO Flow Diagram

```
Admin App                              VIN Details App
    │                                       │
    ├─ User Logs In                         │
    │                                       │
    ├─ User Clicks VIN                      │
    │                                       │
    ├─ Generate OAuth Token ────────────────┤
    │                                       │
    ├─ Redirect to /callback?token=...     │
    │                                       │
    │                   VIN App Receives Token
    │                                       │
    │                   ├─ Verify Token
    │                   ├─ Create Session
    │                   └─ Display VIN Details
    │                                       │
```

## 🛠️ Configuration

### Environment Variables

```env
# AWS Cognito (for production)
REACT_APP_COGNITO_DOMAIN=your-domain.auth.region.amazoncognito.com
REACT_APP_COGNITO_CLIENT_ID=your-client-id
REACT_APP_COGNITO_REGION=us-east-1

# OAuth Redirect URIs
REACT_APP_ADMIN_REDIRECT_URI=http://localhost:3001/callback
REACT_APP_VIN_DETAILS_REDIRECT_URI=http://localhost:3002/callback

# Local Testing
REACT_APP_USE_MOCK_COGNITO=true
REACT_APP_MOCK_COGNITO_PORT=3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/sso-vin-app
MONGODB_DATABASE=sso-vin-app
```

## 📝 Available Scripts

### Root Commands

```bash
npm run dev              # Start both apps in development mode
npm run build           # Build all packages
npm run test            # Run tests in all packages
npm run lint            # Lint all packages
```

### Individual App Commands

```bash
# Admin app
cd apps/admin
npm run dev             # Start dev server on port 3001
npm run build           # Build for production

# VIN Details app
cd apps/vin-details
npm run dev             # Start dev server on port 3002
npm run build           # Build for production
```

## 🔄 OAuth Flow Steps

### 1. User Authentication (Admin App)
```
Email + Password → Mock Cognito → JWT Token → Session Storage
```

### 2. Vehicle Selection
```
User clicks VIN → Generate Authorization Code → Prepare Redirect URI
```

### 3. Cross-App SSO
```
Admin App:
  - Encode token in redirect URL
  - Redirect to: http://localhost:3002/callback?token=JWT_TOKEN&vin=VIN_ID

VIN Details App:
  - Parse URL parameters
  - Validate token
  - Create authenticated session
  - Display VIN details
```

### 4. Session Management
```
localStorage:
  - accessToken: "jwt_token"
  - user: { id, email, role, fullName }
  - expiresAt: timestamp
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Admin app login with demo credentials
- [ ] Dashboard displays vehicle list
- [ ] Click "View Details" on a vehicle
- [ ] Automatically redirected to VIN Details app
- [ ] VIN details are pre-populated
- [ ] Can logout from VIN Details app
- [ ] Can return to Admin app and try another VIN

### Demo Credentials

| App | Email | Password |
|-----|-------|----------|
| Admin | demo@example.com | demo123 |
| VIN Details | user@example.com | password123 |

## 🚀 AWS Deployment

### Prepare for Production

1. **AWS Cognito Setup**:
   - Create Cognito User Pool
   - Configure OAuth settings
   - Set redirect URIs
   - Create app client

2. **Environment Configuration**:
   ```bash
   cp .env.example .env.production
   # Update with your AWS Cognito details
   ```

3. **Build Applications**:
   ```bash
   npm run build
   ```

4. **Deploy to AWS**:
   - Admin: AWS Amplify or S3 + CloudFront
   - VIN Details: AWS Amplify or S3 + CloudFront
   - Backend API: AWS Lambda + API Gateway (if needed)

### Security Checklist
- [ ] Enable HTTPS for all redirect URIs
- [ ] Use secure cookie flags (HttpOnly, Secure, SameSite)
- [ ] Implement CSRF protection
- [ ] Validate tokens on backend
- [ ] Use short token expiration times
- [ ] Implement refresh token rotation

## 📚 Key Files

### Authentication Flow
- `apps/admin/src/contexts/AuthContext.tsx` - Admin auth state management
- `apps/vin-details/src/contexts/AuthContext.tsx` - VIN app auth + SSO callback handling
- `apps/*/src/hooks/useAuth.ts` - Auth hook for components

### Types
- `packages/shared/src/auth.ts` - Authentication types
- `packages/shared/src/vin.ts` - VIN-related types
- `packages/shared/src/oauth.ts` - OAuth configuration types

### Pages
- `apps/admin/src/pages/LoginPage.tsx` - Admin login UI
- `apps/admin/src/pages/DashboardPage.tsx` - Admin dashboard with VIN list
- `apps/vin-details/src/pages/LoginPage.tsx` - VIN app login UI
- `apps/vin-details/src/pages/VinDetailsPage.tsx` - VIN details display

## 🐛 Troubleshooting

### Apps not connecting
- Ensure both apps are running: `npm run dev`
- Check ports: Admin (3001), VIN Details (3002)
- Verify CORS settings if using real backend

### Token validation fails
- Check token expiration in localStorage
- Verify token format in browser DevTools
- Ensure mock Cognito is running (if using mock mode)

### MongoDB connection issues
- Verify MongoDB is running
- Check MONGODB_URI in .env
- Create database: `use sso-vin-app`

### CORS errors
- Verify redirect URIs match in Cognito
- Check proxy settings in vite.config.ts
- Ensure backend CORS headers are set

## 📖 Next Steps

1. **Connect Real Backend**: Replace mock data with API calls
2. **Add Persistence**: Implement MongoDB models for users and VINs
3. **Enhanced Security**: Add token refresh, CSRF tokens, rate limiting
4. **Admin Features**: Add VIN management, user management, analytics
5. **Notifications**: Email/SMS for important events
6. **Mobile App**: React Native version using same OAuth flow

## 📄 License

MIT

## 🤝 Contributing

This is a demonstration project for SSO testing. Feel free to extend it with:
- Real OAuth 2.0 provider integration
- Backend API
- Database persistence
- Advanced UI components
- E2E testing
- CI/CD pipeline

## 📞 Support

For questions about:
- **OAuth 2.0**: See [OAuth 2.0 Spec](https://tools.ietf.org/html/rfc6749)
- **AWS Cognito**: See [AWS Cognito Docs](https://docs.aws.amazon.com/cognito/)
- **React**: See [React Docs](https://react.dev)
