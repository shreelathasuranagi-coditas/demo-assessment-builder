# Quick Start: Login & Authentication

## 🚀 Get Started in 30 Seconds

### Access the Application
- **URL**: http://localhost:4200
- You'll be automatically redirected to the login page

### Option 1: Quick Demo Login (Fastest)
Click one of these buttons on the login page:
- **Clinician** button → Logs in as a clinician
- **Admin** button → Logs in as an administrator

### Option 2: Manual Login
1. **Clinician Account**
   - Email: `demo@clinical.com`
   - Password: `demo123`
   - Role: Clinician
   - Click "Sign In"

2. **Administrator Account**
   - Email: `admin@clinical.com`
   - Password: `demo123`
   - Role: Administrator
   - Click "Sign In"

## 🎨 UI Features

### Login Page
- Modern gradient background with animated pattern
- Professional Material Design form
- Password visibility toggle (eye icon)
- Real-time form validation
- Loading spinner during login
- Demo credentials displayed

### After Login
- **Navbar** appears at top with:
  - Logo and app title
  - User profile section showing name and role
  - User menu with email and sign out option
  - Gradient purple/blue color scheme

### Dashboard
- Enhanced card-based layout
- Gradient background
- Smooth animations on page load
- Better spacing and typography
- Professional color scheme

## 🔐 Authentication Flow

```
1. User visits http://localhost:4200
   ↓
2. Auth guard checks if user is logged in
   ↓
3. If NO session → Redirect to /login
4. If YES session → Show navbar + dashboard
   ↓
5. Login form accepts email, password, role
   ↓
6. AuthService.login() stores user session
   ↓
7. User can navigate to all protected routes
   ↓
8. Click "Sign Out" → Clears session → Back to login
```

## 📱 Demo Users

### Clinician Role
- **Email**: demo@clinical.com
- **Password**: demo123
- **Access**: Full assessment creation, editing, and preview

### Administrator Role
- **Email**: admin@clinical.com
- **Password**: demo123
- **Access**: Full system access (role distinction for future role-based features)

## 🔓 Sign Out

1. Look at the top-right corner of the navbar
2. Click the menu icon (three dots)
3. Select "Sign Out"
4. You'll be redirected to the login page

## 🎯 Key Colors

| Element | Color | Hex |
|---------|-------|-----|
| Primary | Purple Gradient | #667eea → #764ba2 |
| Accent | Orange | #f7971e |
| Success | Green | #4caf50 |
| Background | Light Blue-Gray | #f5f7fa |
| Text | Dark Gray | #212121 |

## 💻 Session Storage

User sessions are stored in browser's localStorage:
- **Key**: `auth_user` - Stores user profile data
- **Key**: `auth_token` - Stores session token
- **Persistence**: Session persists across page refreshes
- **Clear**: Closes when browser closes (can be persistent if needed)

## 🚀 For Development

### Test Different Scenarios

1. **Fresh Login**
   - Clear browser cache/cookies
   - Go to http://localhost:4200
   - Login again

2. **Session Persistence**
   - Login once
   - Refresh page (F5)
   - User stays logged in

3. **Route Protection**
   - Login as clinician
   - Copy dashboard URL
   - Try to access directly without logging in
   - Should redirect to login

4. **Quick Login**
   - Click "Clinician" button
   - Should log in instantly
   - Check navbar for user info

## 📊 Component Structure

```
App (app.ts)
├── NavbarComponent (shows when logged in)
└── RouterOutlet
    ├── LoginComponent (public route)
    ├── DashboardComponent (protected)
    ├── AssessmentDetailsComponent (protected)
    ├── QuestionBuilderComponent (protected)
    └── PreviewComponent (protected)
```

## 🔧 Modifying Demo Credentials

To change demo credentials, edit `login.component.ts`:

```typescript
this.loginForm = this.fb.group({
  email: ['demo@clinical.com', [Validators.required, Validators.email]],  // ← Change this
  password: ['demo123', Validators.required],  // ← Or this
  role: ['clinician', Validators.required]
});
```

## 🎓 Understanding the Code

### AuthService (src/app/services/auth.service.ts)
- Manages login state with Angular Signals
- Stores user data in localStorage
- Provides reactive state for components

### Login Component (src/app/components/login/login.component.ts)
- Reactive form with email, password, role
- Integrates with AuthService
- Handles form submission and validation

### Auth Guard (src/app/guards/auth.guard.ts)
- Protects routes from unauthorized access
- Redirects to login if not authenticated
- Used in route configuration

### Navbar Component (src/app/components/navbar/navbar.component.ts)
- Displays current user info
- Provides logout functionality
- Shows role badge

## 🚀 Next Steps

1. **Add Backend Integration**
   - Connect to real API for authentication
   - Implement JWT tokens
   - Add refresh token logic

2. **Enhance Security**
   - Add password strength validation
   - Implement two-factor authentication
   - Add session timeout

3. **Improve UX**
   - Add "Forgot Password" link
   - Add password reset flow
   - Add user registration

4. **Add Role Features**
   - Different UI for clinician vs admin
   - Different permissions/routes
   - Role-specific dashboards

---

**Tip**: For development, use the quick demo buttons for fastest access!
