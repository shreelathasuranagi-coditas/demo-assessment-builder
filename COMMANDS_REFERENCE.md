# Clinical Assessment Builder - Command Reference

## 🚀 Development Commands

### Start Development Server
```bash
npm start
# Opens http://localhost:4200 automatically
# Hot reload enabled - changes appear instantly
```

### Build for Production
```bash
npm run build
# Output: dist/mock-2/browser/
# Ready to deploy
```

### Watch Mode (Build on changes)
```bash
npm run watch
# Continuously rebuilds as you edit files
```

### Run Tests
```bash
npm test
# Runs Jasmine test suite
# Note: Tests not included in MVP (structure ready)
```

---

## 📁 Project Structure Navigation

### View All Components
```bash
# List all component files
dir src\app\components /s /b

# Or with PowerShell
Get-ChildItem src\app\components -Recurse -Filter *.component.ts
```

### View All Models
```bash
dir src\app\models

# PowerShell
Get-ChildItem src\app\models
```

### View Service
```bash
dir src\app\services

# PowerShell
Get-ChildItem src\app\services
```

---

## 🛠️ Git Commands (when ready)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: Clinical Assessment Builder MVP"
```

### Create Branch for Development
```bash
git checkout -b develop
```

### Create Feature Branch
```bash
git checkout -b feature/new-feature
```

### Commit Changes
```bash
git add .
git commit -m "feat: Add new feature"
```

### Push to Remote
```bash
git push origin feature/new-feature
```

---

## 🧪 Testing Commands

### Test Individual File
```bash
npm test -- --include='**/assessment.service.spec.ts'
```

### Test with Coverage
```bash
npm test -- --code-coverage
```

### Run Headless (CI/CD)
```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

---

## 🔍 Debugging Commands

### Check Browser Console
- Press `F12` to open DevTools
- Go to Console tab
- Try these commands:

```javascript
// View all assessments
localStorage.getItem('clinical_assessments')

// Parse and format
JSON.parse(localStorage.getItem('clinical_assessments'))

// Clear all data
localStorage.removeItem('clinical_assessments')

// Check localStorage size
Object.keys(localStorage).reduce((total, key) => 
  total + localStorage[key].length, 0
)
```

### View Component State (in console)
```javascript
// When debugging in component:
// Add this to component ngOnInit
window.DEBUG = {
  assessment: this.assessment$(),
  answers: this.answers,
  visibleQuestions: this.visibleQuestionIds()
};

// Then in console:
DEBUG.assessment
DEBUG.answers
DEBUG.visibleQuestions
```

---

## 📦 Installation & Dependency Management

### Fresh Install
```bash
# Delete node_modules and lock file
rm -r node_modules
rm package-lock.json

# Reinstall all dependencies
npm install
```

### Install Specific Package
```bash
# Add new Angular Material component
npm install @angular/material@20

# Add other packages
npm install --save package-name
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all packages
npm update

# Update Angular CLI
npm install -g @angular/cli@20
```

---

## 🏗️ Build & Deploy Commands

### Production Build with Stats
```bash
ng build --configuration production --stats-json
```

### Analyze Bundle Size
```bash
npm install -g webpack-bundle-analyzer

# After build
webpack-bundle-analyzer dist/mock-2/browser/stats.json
```

### Serve Production Build Locally
```bash
npm install -g http-server

# Build first
npm run build

# Serve
http-server dist/mock-2/browser
```

---

## 🔧 Angular CLI Commands

### Generate New Component
```bash
ng generate component components/my-component
# or shorthand
ng g c components/my-component

# Standalone (preferred)
ng g c components/my-component --standalone
```

### Generate Service
```bash
ng generate service services/my-service
ng g s services/my-service
```

### Generate Model/Interface
```bash
ng generate interface models/my-model
ng g i models/my-model
```

### Generate Module
```bash
ng generate module modules/my-module
ng g m modules/my-module
```

---

## 📝 Code Formatting & Linting

### Format Code
```bash
# Install prettier (if not already)
npm install -D prettier

# Format all files
npx prettier --write "src/**/*.{ts,html,scss}"

# Format specific file
npx prettier --write src/app/services/assessment.service.ts
```

### Check Formatting
```bash
npx prettier --check "src/**/*.{ts,html,scss}"
```

### Lint TypeScript
```bash
# With ESLint (when configured)
npx eslint "src/**/*.ts"

# Fix issues
npx eslint "src/**/*.ts" --fix
```

---

## 🚀 Docker Commands (Optional)

### Build Docker Image
```dockerfile
# Create Dockerfile in project root
FROM node:18 as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:latest
COPY --from=builder /app/dist/mock-2/browser /usr/share/nginx/html
EXPOSE 80
```

### Build and Run
```bash
# Build image
docker build -t clinical-assessment-builder .

# Run container
docker run -p 8080:80 clinical-assessment-builder

# Visit http://localhost:8080
```

---

## 📊 Performance Monitoring

### Chrome DevTools Performance
1. Open DevTools (`F12`)
2. Go to Performance tab
3. Click record (dot icon)
4. Interact with app
5. Stop recording
6. Analyze the timeline

### Network Monitoring
1. Open DevTools (`F12`)
2. Go to Network tab
3. Reload page (`F5`)
4. See all requests and response times

### Memory Profiling
1. Open DevTools (`F12`)
2. Go to Memory tab
3. Take heap snapshots
4. Compare snapshots over time

---

## 🔄 Continuous Development Workflow

### Daily Development
```bash
# Start development
npm start

# In another terminal, make changes in editor

# When you want to test:
# 1. Save file (auto-reload)
# 2. Refresh browser (F5)
# 3. Check console (F12)

# Commit changes
git add .
git commit -m "feat: description"
```

### Before Committing
```bash
# Run tests
npm test

# Check build
npm run build

# Verify no errors
# Then commit
git push
```

---

## 🐛 Troubleshooting Commands

### Clear Build Cache
```bash
rm -r dist .angular

# PowerShell
Remove-Item -Recurse dist, .angular
```

### Rebuild Everything
```bash
npm install
npm run build
```

### Check TypeScript Errors
```bash
npx tsc --noEmit
```

### Verify Routes
```bash
# Check in console
ng.router.router.config
```

---

## 🧹 Maintenance Commands

### Check Project Health
```bash
# View TypeScript version
npx tsc --version

# View Angular version
ng version

# View npm version
npm --version

# Check Node version
node --version
```

### Update Project
```bash
# Update Angular
ng update @angular/cli @angular/core

# Update Angular Material
ng update @angular/material

# Update all dependencies
npm update
```

### Clean Build
```bash
# Remove everything and start fresh
rm -r node_modules dist .angular package-lock.json
npm install
npm start
```

---

## 📋 Quick Reference Checklist

### Before Demo
- [ ] `npm start` - Server running
- [ ] `http://localhost:4200` - App loads
- [ ] Clear localStorage for clean state
- [ ] Test complete flow (create → build → preview)

### Before Commit
- [ ] No console errors (F12)
- [ ] No red underlines in code
- [ ] `npm run build` succeeds
- [ ] Code formatted with Prettier

### Before Deployment
- [ ] `npm run build` - Production build
- [ ] Test `/dist` output locally
- [ ] Environment variables configured
- [ ] localStorage vs API decision made

---

## 🎓 Helpful Resources

### Documentation Files
- `QUICK_START.md` - 5-minute setup
- `IMPLEMENTATION_GUIDE.md` - Feature docs
- `ARCHITECTURE.md` - System design
- `PROJECT_SUMMARY.md` - Project overview

### Angular Resources
- [Angular Documentation](https://angular.io/docs)
- [Angular Material](https://material.angular.io)
- [Angular CLI Reference](https://angular.io/cli)

### VS Code Extensions
- Angular Language Service
- Material Icon Theme
- Prettier - Code formatter
- ESLint
- Thunder Client (for API testing later)

---

## 🎯 Common Workflows

### Create New Feature
```bash
# 1. Create branch
git checkout -b feature/my-feature

# 2. Generate component
ng g c components/my-component --standalone

# 3. Add to routes
# Edit src/app/app.routes.ts

# 4. Test
npm start

# 5. Commit
git add .
git commit -m "feat: add my feature"

# 6. Push
git push origin feature/my-feature
```

### Debug Assessment Service
```bash
# 1. Add debug logging in service
console.log('Method called', data);

# 2. Run app
npm start

# 3. Open console (F12)

# 4. Check logs as you interact

# 5. Use DevTools debugger (click line numbers)
```

### Update Material Theme
```bash
# 1. Edit src/styles.scss
# Change mat.$azure-palette to different palette

# 2. Save (auto-reload)

# 3. See changes in browser immediately
```

---

## 🚨 Error Recovery

### TypeScript Errors
```bash
# Clear cache and rebuild
rm -r .angular
npm run build
```

### Dependencies Conflict
```bash
# Remove lock file and reinstall
rm package-lock.json
npm install
```

### Build Fails
```bash
# Full clean rebuild
rm -r node_modules dist .angular package-lock.json
npm install
npm start
```

### Port Already in Use
```bash
# Use different port
ng serve --port 4201
```

---

## 📞 When Stuck

1. **Check error message** in terminal/console
2. **Search error** on Stack Overflow
3. **Check documentation** in project docs/
4. **Clear cache** and rebuild
5. **Restart dev server** (`npm start`)
6. **Restart VS Code**
7. **Restart computer** (last resort)

---

**Keep this reference handy for common development tasks!** 📚
