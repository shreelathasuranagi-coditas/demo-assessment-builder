# Clinical Assessment Builder – Phase 1 (MVP)

A modern Angular 20 application with Angular Material that enables clinicians and admins to build, edit, and preview configurable healthcare assessments.

## 🚀 Features

### Core Functionality
- ✅ **Assessment Management** - Create, edit, and delete assessments
- ✅ **Question Builder** - Add questions with multiple types (Single Choice, Multi Choice, Short Text)
- ✅ **Reordering** - Arrange questions with simple up/down arrows
- ✅ **Conditional Logic** - Show questions based on previous answers
- ✅ **Preview Mode** - Patient-like questionnaire preview
- ✅ **Draft Saving** - Auto-persist assessments to browser localStorage
- ✅ **Material Design** - Professional, clean UI with Angular Material

### Assessment Question Types
1. **Single Choice** - Radio button selection
2. **Multi Choice** - Checkbox selection (multiple answers)
3. **Short Text** - Free-form text input

### Conditional Logic
- Each question can have one conditional rule
- Rules: Show question IF [Previous Question] equals [Option Value]
- Evaluated in real-time during preview
- Automatic cleanup when referenced questions are deleted

## 🛠️ Tech Stack

- **Angular** 20 (Standalone Components)
- **Angular Material** 20 (Material 3 Design)
- **TypeScript** 5.9
- **SCSS** for styling
- **RxJS** for reactive patterns
- **localStorage** for data persistence

## 📦 Project Structure

```
src/
├── app/
│   ├── models/                    # Data models
│   │   ├── assessment.ts         # Assessment interface & factory
│   │   ├── question.ts           # Question interface & factory
│   │   ├── conditional-rule.ts   # Conditional rule interface
│   │   └── index.ts              # Model exports
│   │
│   ├── services/
│   │   └── assessment.service.ts # CRUD & state management
│   │
│   ├── components/
│   │   ├── dashboard/            # Main assessment list view
│   │   │   ├── create-assessment-dialog/
│   │   │   └── dashboard.component.*
│   │   │
│   │   ├── assessment-details/   # Metadata editor
│   │   └── assessment-details.component.*
│   │
│   │   ├── question-builder/     # Question editor UI
│   │   │   ├── question-list/    # Question list panel
│   │   │   ├── question-editor/  # Individual question editor
│   │   │   └── question-builder.component.*
│   │   │
│   │   ├── conditional-rule-editor/  # Conditional logic UI
│   │   └── conditional-rule-editor.component.*
│   │
│   │   └── preview/              # Patient preview mode
│   │       └── preview.component.*
│   │
│   ├── app.routes.ts            # Route definitions
│   ├── app.config.ts            # Application configuration
│   ├── app.ts                   # Root component
│   └── app.scss                 # Global styles
│
├── styles.scss                  # Material theme & global styles
└── main.ts                      # Bootstrap entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone/extract the project
cd mock-2

# Install dependencies
npm install

# Start the development server
npm start

# Navigate to http://localhost:4200
```

### Build for Production

```bash
npm run build

# Output will be in dist/mock-2/browser
```

## 📱 User Flows

### 1. Create Assessment
1. Dashboard → Click "Create New Assessment"
2. Enter name and category in dialog
3. Fill assessment metadata (name, category, description)
4. Click "Next: Build Questions"

### 2. Build Questions
1. Question Builder opens with empty list
2. Click + button to add questions
3. Edit each question:
   - Enter question text
   - Select type (Single/Multi Choice or Short Text)
   - For choice questions: add answer options
   - Toggle "Required" flag
   - Optionally add conditional rule
4. Reorder questions using arrow buttons
5. Delete questions with delete button

### 3. Add Conditional Logic
1. Select a question (not the first one)
2. Click "Add Rule" in the conditional section
3. Choose previous question to reference
4. Select the answer value that triggers visibility
5. Save rule

### 4. Preview Assessment
1. From Question Builder, click "Preview"
2. See assessment as patient would experience it
3. Navigate through questions with Next/Back
4. Conditional questions appear/hide based on answers
5. Required fields prevent progression
6. Close preview to return to builder

### 5. Save & Exit
1. Click "Save & Exit" to persist changes
2. Assessment saved to browser localStorage
3. Return to dashboard

## 💾 Data Persistence

All assessments are saved to browser `localStorage` under the key `clinical_assessments`. Data is persisted whenever:
- Assessment metadata is saved
- Questions are added, edited, or deleted
- Questions are reordered
- Conditional rules are modified

**Note:** Data persists across browser sessions but is local to each browser/device.

## 🧪 Testing Scenarios

### Basic Flow
1. ✅ Create assessment with name "Test Assessment"
2. ✅ Add 3 questions of different types
3. ✅ Preview to verify rendering
4. ✅ Return to dashboard
5. ✅ Verify assessment appears in list

### Conditional Logic
1. ✅ Add Q1: "Have family history?" (Single Choice: Yes/No)
2. ✅ Add Q2: "Specify relatives" (Short Text)
3. ✅ Add rule to Q2: Show IF Q1 = "Yes"
4. ✅ Preview: Q2 should not appear initially
5. ✅ Select "Yes" for Q1: Q2 appears
6. ✅ Select "No" for Q1: Q2 disappears

### Reordering
1. ✅ Add 3 questions
2. ✅ Click arrow buttons to reorder
3. ✅ Preview shows new order
4. ✅ Numbers update in list

### Question Deletion
1. ✅ Create Q1 and Q2
2. ✅ Add rule to Q2 referencing Q1
3. ✅ Delete Q1
4. ✅ Verify Q2's rule is cleared
5. ✅ Preview works without errors

## 🎨 UI Components

### Dashboard
- Material table with sortable columns
- Quick access buttons (Edit, Delete)
- Create new assessment dialog
- Status badge (Draft/Published)

### Question Builder
- Split-panel layout (List + Editor)
- Real-time updates
- Error validation display
- Conditional rule editor card

### Preview Mode
- Full-screen patient experience
- Progress bar with percentage
- Conditional question logic
- Next/Back navigation
- Required field validation

## ⚙️ Configuration

### Material Theme
Update `src/styles.scss` to change colors:
```scss
@use '@angular/material' as mat;

html {
  @include mat.theme((
    color: (
      primary: mat.$azure-palette,  // Change primary color
      tertiary: mat.$blue-palette,  // Change accent
    ),
  ));
}
```

### localStorage Key
Modify in `AssessmentService`:
```typescript
const STORAGE_KEY = 'clinical_assessments'; // Change key here
```

## 🔄 Assessment Data Model

```typescript
interface Assessment {
  assessmentId: string;
  name: string;
  category: 'Oncology' | 'Hereditary Cancer' | 'Reproductive Health' | 'Other';
  description: string;
  status: 'Draft' | 'Published';
  questions: Question[];
  createdAt: Date;
  updatedAt: Date;
}

interface Question {
  id: string;
  text: string;
  type: 'single_choice' | 'multi_choice' | 'short_text';
  required: boolean;
  options: string[];
  conditional: ConditionalRule | null;
}

interface ConditionalRule {
  questionId: string;  // ID of question to check
  value: string;       // Answer value that triggers visibility
}
```

## 🚀 Future Enhancements (Phase 2+)

- [ ] Patient intake flow with response storage
- [ ] JSON/FHIR export
- [ ] EHR integration and webhooks
- [ ] Multi-page assessments
- [ ] Drag-drop question reordering
- [ ] Advanced question types (date, file upload, sliders)
- [ ] Assessment versioning and publishing
- [ ] Analytics and response dashboard
- [ ] Role-based access control
- [ ] Real-time collaboration
- [ ] Assessment templates library

## 🐛 Known Limitations (MVP)

- No backend API (localStorage only)
- Single user per browser
- No authentication system
- Limited question types
- No multi-page support
- Single conditional rule per question (equals operator only)

## 📝 Development Notes

### State Management
- Uses Angular signals (`signal()`) for reactive state
- `AssessmentService` is singleton (root-provided)
- No NgRx/Akita - intentionally kept simple for MVP

### Change Detection
- OnPush strategy available (can optimize later)
- Currently using default strategy for simplicity

### Accessibility
- Material components include ARIA labels
- Keyboard navigation supported
- Color not sole indicator (icons + text)

### Performance
- Lazy loading not needed for MVP size
- Virtual scrolling can be added for large question lists (100+)
- Memoization can optimize conditional rule evaluation

## 📞 Support

For issues or feature requests:
1. Check the dashboard console for errors
2. Verify localStorage is enabled in browser
3. Clear localStorage and reload if data corrupts
4. Check browser DevTools for full error stack

## 📄 License

Internal healthcare application - All rights reserved

---

**Built with Angular 20 & Angular Material** ✨
