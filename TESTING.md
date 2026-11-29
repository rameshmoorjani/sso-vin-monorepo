# SSO VIN Monorepo - Testing Guide

## Overview
This guide explains how to test the Single Sign-On (SSO) flow between the Admin Dashboard and VIN Details applications.

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- MongoDB running locally (optional, not required for mock testing)
- Two browser windows or tabs

## Setup

### 1. Install Dependencies
```bash
cd c:\Users\rames\projects\sso-vin-monorepo
npm install
```

This will install dependencies for:
- Root workspace
- `packages/shared` package
- `apps/admin` application
- `apps/vin-details` application

### 2. Configure Environment
```bash
# Copy environment template
cp .env.example .env.local

# Update if needed (optional for local testing)
# REACT_APP_USE_MOCK_COGNITO=true  (already set)
```

## Running the Applications

### Start Development Mode

**Option 1: Run All Apps Together**
```bash
npm run dev
```

This command uses `concurrently` to start both apps simultaneously:
- Admin Dashboard: http://localhost:3001
- VIN Details Viewer: http://localhost:3002

Both apps will auto-reload when you make code changes.

**Option 2: Run Apps Individually**

Terminal 1 (Admin):
```bash
cd apps/admin
npm run dev
# Server running at http://localhost:3001
```

Terminal 2 (VIN Details):
```bash
cd apps/vin-details
npm run dev
# Server running at http://localhost:3002
```

## Test Scenarios

### Scenario 1: Basic SSO Flow (Recommended First Test)

**Objective**: Verify complete SSO flow from Admin to VIN Details

**Steps**:

1. **Open Admin Dashboard**
   - URL: http://localhost:3001
   - You should see login page

2. **Login with Demo Credentials**
   - Option A: Click "Use Demo Credentials" button (auto-fills form)
   - Option B: Manually enter:
     - Email: `demo@example.com`
     - Password: `demo123`
   - Click "Login"

3. **Verify Dashboard Loads**
   - Should see "Welcome, Test User"
   - Vehicle list should display 3 vehicles:
     - 2015 Honda Civic
     - 2013 Chevy Malibu
     - 2006 Saturn Ion

4. **Trigger SSO**
   - Click "View Details" on any vehicle
   - You should be automatically redirected to http://localhost:3002
   - **No login prompt!** ✨

5. **Verify VIN Details Load**
   - Should show vehicle information (make, model, year, VIN)
   - Should show owner information
   - Should show maintenance history
   - Browser address should be http://localhost:3002/callback (or similar)

6. **Check Authentication**
   - Open DevTools (F12) → Application → Storage → Local Storage
   - Should see `accessToken` and `user` keys stored
   - Logout button should be visible

**Expected Outcome**: Seamless transition from Admin to VIN Details without re-authentication.

---

### Scenario 2: Independent VIN App Login

**Objective**: Verify VIN Details app works independently

**Steps**:

1. **Open VIN Details Directly**
   - URL: http://localhost:3002
   - Should see login page

2. **Login with Different Credentials**
   - Click "Use Demo Credentials" or enter:
     - Email: `user@example.com`
     - Password: `password123`
   - Click "Login"

3. **Verify Access**
   - Should load VIN details page
   - Should show vehicle information

**Expected Outcome**: VIN Details app works independently even without Admin app.

---

### Scenario 3: Session Persistence

**Objective**: Verify sessions persist across page reloads

**Steps**:

1. **Login to Admin**
   - URL: http://localhost:3001
   - Login with demo credentials

2. **Reload Page**
   - Press F5 or Ctrl+R
   - Should remain logged in (not redirected to login page)
   - Dashboard should load immediately

3. **Check Storage**
   - DevTools → Application → Local Storage
   - Tokens should still exist

**Expected Outcome**: Session persists without token re-validation.

---

### Scenario 4: Logout Flow

**Objective**: Verify logout clears sessions properly

**Steps**:

1. **Login to Admin**
   - URL: http://localhost:3001
   - Login with demo credentials

2. **Logout**
   - Click "Logout" button in top right

3. **Verify Logout**
   - Should redirect to login page
   - Local Storage should be cleared (check DevTools)

4. **Try Accessing Dashboard**
   - Manually navigate to http://localhost:3001/dashboard
   - Should redirect to login page (not accessible without auth)

**Expected Outcome**: Logout clears all sessions and tokens.

---

### Scenario 5: Multiple VINs

**Objective**: Verify SSO works with different vehicles

**Steps**:

1. **Login to Admin**
   - http://localhost:3001
   - Login with demo credentials

2. **Click First Vehicle**
   - "2015 Honda Civic"
   - Should redirect to VIN Details app

3. **Go Back to Admin**
   - Open new tab: http://localhost:3001
   - Should still be logged in
   - Or use browser back button

4. **Click Different Vehicle**
   - "2013 Chevy Malibu"
   - Should redirect to VIN Details app with different VIN

5. **Verify VIN Data Changed**
   - Should show Chevy Malibu info (not Honda Civic)

**Expected Outcome**: SSO works for multiple vehicles without re-authentication.

---

### Scenario 6: Token Flow Inspection

**Objective**: Understand and inspect the token flow

**Steps**:

1. **Open Admin**
   - http://localhost:3001
   - Login with demo credentials

2. **Open Browser DevTools**
   - Press F12
   - Go to Application → Local Storage
   - Find entry for `http://localhost:3001`

3. **Inspect Stored Data**
   - `accessToken`: JWT token (should start with `mock-`)
   - `user`: JSON string with user object
   - Look for: `id`, `email`, `username`, `fullName`, `role`

4. **Click View Details**
   - Watch URL bar during redirect
   - Should see: `http://localhost:3002/callback?token=...&vin=...`

5. **Check VIN App Storage**
   - In VIN Details app (port 3002)
   - Local Storage should have same `accessToken` and `user`

**Expected Outcome**: Token is successfully passed and stored across apps.

---

## Browser DevTools Inspection

### Check Authentication State

**Steps**:
1. Login to either app
2. Press F12 (or right-click → Inspect)
3. Click "Application" tab
4. Left sidebar → Storage → Local Storage
5. Click on the app URL

**What to look for**:
```json
{
  "accessToken": "mock-access-token or JWT",
  "user": {
    "id": "1",
    "email": "user@example.com",
    "username": "user",
    "fullName": "User Full Name",
    "role": "admin or user",
    "idToken": "token",
    "accessToken": "token",
    "expiresIn": 3600,
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

### Monitor Network Traffic

**Steps**:
1. Open DevTools → Network tab
2. Reload page
3. Click "View Details" button
4. Watch requests

**What to look for**:
- Redirect requests (status 301/302)
- If using real backend, API calls to `/api/`
- Request/Response headers
- Authorization headers (if implemented)

### Console Logs

**Steps**:
1. Open DevTools → Console tab
2. Trigger SSO flow
3. Look for messages

**Expected output**:
- No errors should appear
- May see warnings about React strict mode (normal in dev)
- Successful auth should log state updates

---

## Troubleshooting

### Issue: Blank White Screen on Port 3001/3002

**Causes**:
- Application crashed
- Module loading failed
- Build didn't complete

**Solution**:
1. Check terminal output for errors
2. Stop dev server (Ctrl+C)
3. Clear node_modules: `rm -r node_modules` (or Windows: `rmdir /s /q node_modules`)
4. Reinstall: `npm install`
5. Restart: `npm run dev`

---

### Issue: "Cannot GET /dashboard" or Redirect Loop

**Causes**:
- Server not running
- Port already in use
- React Router not configured properly

**Solution**:
1. Verify both apps are running: `npm run dev`
2. Check ports:
   - Admin: 3001 (run `netstat -ano | findstr :3001` on Windows)
   - VIN: 3002 (run `netstat -ano | findstr :3002` on Windows)
3. If port in use, kill process or change port in `vite.config.ts`

---

### Issue: "Cannot find module '@sso-vin/shared'"

**Causes**:
- Dependencies not installed
- Build failed for shared package

**Solution**:
```bash
# From root directory
npm install

# If still failing, rebuild shared package
cd packages/shared
npm run build

# Then try dev mode again
npm run dev
```

---

### Issue: Logout Doesn't Clear Storage

**Causes**:
- Multiple tabs open
- Storage not properly cleared in logout function

**Solution**:
1. Close all tabs of the app
2. Clear browser storage manually:
   - DevTools → Application → Local Storage
   - Right-click → Delete All
3. Reload page
4. Should show login screen

---

### Issue: Token Not Passing Between Apps

**Causes**:
- Redirect URL incorrect
- Query parameters not being read

**Solution**:
1. Check Admin app: `apps/admin/src/pages/DashboardPage.tsx`
   - `redirectToVinApp()` function should build correct URL
2. Check VIN app: `apps/vin-details/src/contexts/AuthContext.tsx`
   - `handleSSOCallback()` should parse URL parameters
3. Inspect Network tab:
   - Look for redirect requests
   - Verify token is in URL query string

---

## Performance Testing

### Measure App Load Time

**Steps**:
1. Open DevTools → Network tab
2. Reload page
3. Look at "Finish" time at bottom

**Expected values**:
- Initial load: < 2 seconds
- Subsequent redirects: < 1 second

### Check Bundle Size

```bash
# After building
cd apps/admin
npm run build

# Check dist/ folder size
# Should be < 1MB for production build
```

---

## Security Testing

### Verify Token Security

**Steps**:
1. Login to app
2. Open DevTools → Application → Local Storage
3. Copy the `accessToken` value
4. In console, run: `console.log(localStorage.getItem('accessToken'))`

**What to check**:
- Token should be opaque (doesn't expose sensitive data)
- For real Cognito: should be a valid JWT
- Never store sensitive data in localStorage (passwords, full PII)

### Test CORS

**Steps**:
1. If backend is added, monitor Network tab
2. Cross-origin requests should include proper CORS headers
3. Should not see "CORS error" messages

---

## Automated Testing (Future)

For future implementation:

```bash
# Unit tests with Vitest
npm run test

# E2E tests with Playwright
npx playwright test

# Component tests with Testing Library
npm test -- --watch
```

---

## Checklist: Ready for Production

Before deploying to AWS, verify:

- [ ] SSO flow works without errors
- [ ] Multiple users can authenticate
- [ ] Token passing between apps works
- [ ] Session persistence works
- [ ] Logout clears all storage
- [ ] No console errors or warnings
- [ ] No sensitive data in localStorage
- [ ] Build completes without errors
- [ ] Production environment variables set
- [ ] AWS Cognito credentials configured

---

## Demo Video Script

If creating a demo video:

```
1. Show admin login (5 sec)
2. Show vehicle list (5 sec)
3. Click "View Details" (1 sec)
4. Show automatic redirect (3 sec)
5. Show VIN details loaded (5 sec)
6. Show token in DevTools (5 sec)
Total: ~24 seconds
```

---

## Additional Resources

- **OAuth 2.0**: https://tools.ietf.org/html/rfc6749
- **React Docs**: https://react.dev
- **AWS Cognito**: https://docs.aws.amazon.com/cognito/
- **Vite Docs**: https://vitejs.dev
- **TypeScript Docs**: https://www.typescriptlang.org/docs

---

## Questions?

Refer to:
1. README.md - Project overview
2. .github/copilot-instructions.md - Architecture and conventions
3. Source code comments - Specific implementation details
4. Console logs and DevTools - Runtime debugging
