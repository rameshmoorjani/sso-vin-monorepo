# SSO VIN Monorepo - Copilot Instructions

## Project Overview
This is a React-based Single Sign-On (SSO) monorepo demonstrating OAuth 2.0 flow with two independent applications communicating through AWS Cognito (or mock Cognito for testing).

## Architecture
- **Monorepo**: npm workspaces with shared package
- **Apps**: Admin Dashboard (port 3001) + VIN Details Viewer (port 3002)
- **Frontend**: React 18, TypeScript, Vite
- **Testing**: Mock Cognito OAuth for local development
- **Deployment**: AWS-ready (Amplify, S3+CloudFront)

## Key Files

### Configuration
- `package.json` - Root workspace configuration
- `tsconfig.json` - TypeScript root config
- `.env.example` - Environment template
- `.github/copilot-instructions.md` - This file

### Shared Package
- `packages/shared/src/` - Common types and utilities
  - `auth.ts` - Authentication types
  - `vin.ts` - Vehicle types
  - `oauth.ts` - OAuth configuration
  - `index.ts` - Utility functions

### Admin App (Port 3001)
- `apps/admin/src/main.tsx` - Application entry point
- `apps/admin/src/App.tsx` - Router and app structure
- `apps/admin/src/contexts/AuthContext.tsx` - Auth state management
- `apps/admin/src/pages/LoginPage.tsx` - Login UI
- `apps/admin/src/pages/DashboardPage.tsx` - Vehicle list + SSO trigger

### VIN Details App (Port 3002)
- `apps/vin-details/src/main.tsx` - Application entry point
- `apps/vin-details/src/App.tsx` - Router and app structure
- `apps/vin-details/src/contexts/AuthContext.tsx` - Auth + SSO callback
- `apps/vin-details/src/pages/LoginPage.tsx` - Login UI
- `apps/vin-details/src/pages/VinDetailsPage.tsx` - VIN details display

## Development Workflow

### Starting Development
```bash
cd c:\Users\rames\projects\sso-vin-monorepo
npm install
npm run dev
```

### Testing SSO Flow
1. Navigate to http://localhost:3001 (Admin)
2. Login with demo credentials
3. Click "View Details" on any vehicle
4. Automatic redirect to http://localhost:3002 with authentication

### Building for Production
```bash
npm run build
# Generates dist/ folders in each app
```

## Common Tasks

### Add New Shared Type
1. Create new file in `packages/shared/src/`
2. Export from `packages/shared/src/index.ts`
3. Import in apps: `import { NewType } from '@sso-vin/shared'`

### Add New Page to Admin App
1. Create component in `apps/admin/src/pages/`
2. Add route in `apps/admin/src/App.tsx`
3. Use `useAuth()` hook for auth state

### Modify Authentication Flow
- Admin: Edit `apps/admin/src/contexts/AuthContext.tsx`
- VIN App: Edit `apps/vin-details/src/contexts/AuthContext.tsx`

### Environment Configuration
- Copy `.env.example` to `.env.local`
- Modify settings for local/production environment
- For AWS Cognito: Set `REACT_APP_USE_MOCK_COGNITO=false`

## OAuth 2.0 Flow

```
User Login (Admin) → Generate Token → Click VIN → Redirect with Token → Auto-Login (VIN App)
```

**Key Points:**
- Token passed via URL query parameter
- VIN Details app handles SSO callback automatically
- Session stored in localStorage
- Token validation on page load

## Testing Checklist

- [ ] Admin login successful
- [ ] Dashboard displays vehicle list
- [ ] "View Details" click redirects to VIN app
- [ ] VIN details load without re-login
- [ ] Logout from VIN app clears session
- [ ] Can login to VIN app independently

## Deployment Notes

### Pre-deployment
1. Set real AWS Cognito credentials in `.env.production`
2. Update redirect URIs in Cognito console
3. Run `npm run build`
4. Test production build locally: `npm run preview`

### AWS Deployment Options
- **Frontend**: AWS Amplify, S3 + CloudFront, Vercel
- **API**: AWS Lambda + API Gateway (future)
- **Database**: MongoDB Atlas or DocumentDB

### Security Checklist
- [ ] HTTPS enabled on all endpoints
- [ ] Secure cookie flags set
- [ ] Token expiration configured
- [ ] CSRF protection in place
- [ ] Input validation implemented

## Debugging

### Check Authentication
- Open DevTools → Application → Local Storage
- Look for `accessToken` and `user` keys
- Verify token format and expiration

### Monitor OAuth Flow
- Network tab → Check redirect URLs
- Verify token is passed in query parameters
- Check response headers for CORS issues

### Common Issues
- **Redirect not working**: Check ports and redirect URIs match
- **Token invalid**: Verify token encoding/decoding
- **CORS errors**: Check proxy configuration in vite.config.ts
- **Session lost**: Check localStorage permissions

## Standards and Conventions

### File Organization
```
apps/*/src/
├── main.tsx           # Vite entry point
├── App.tsx            # App router
├── contexts/          # React Context providers
├── hooks/             # Custom React hooks
├── pages/             # Route page components
├── components/        # Reusable components
├── styles/            # Shared styles (optional)
└── types/             # Local type definitions
```

### Naming Conventions
- Components: PascalCase (`AdminPage.tsx`)
- Hooks: `use*` prefix (`useAuth.ts`)
- Contexts: `*Context.tsx` suffix
- Types: Exported from `@sso-vin/shared`

### Code Style
- TypeScript: Strict mode enabled
- React: Functional components + hooks
- Styling: Inline objects (can migrate to CSS later)
- Comments: Focus on "why", not "what"

## Related Documentation
- README.md - Project overview and quick start
- .env.example - Environment configuration template
- packages/shared/ - Shared types documentation
- OAuth 2.0 Specification: https://tools.ietf.org/html/rfc6749

## Future Enhancements
- [ ] Add backend API server
- [ ] Implement real Cognito integration
- [ ] Add E2E tests (Cypress/Playwright)
- [ ] Add unit tests (Vitest)
- [ ] Add CI/CD pipeline (GitHub Actions)
- [ ] Mobile app (React Native)
- [ ] Advanced admin features
- [ ] Analytics and monitoring
