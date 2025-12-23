# Architecture & Design Documentation

## System Design Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Clinical Assessment Builder              │
│                     Angular 20 Application                  │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    Route Layer (app.routes.ts)              │
├──────────────────────────────────────────────────────────────┤
│  /                           → DashboardComponent           │
│  /assessments/:id/details    → AssessmentDetailsComponent   │
│  /assessments/:id/questions  → QuestionBuilderComponent     │
│  /assessments/:id/preview    → PreviewComponent            │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│                  Service Layer (Singleton)                  │
├──────────────────────────────────────────────────────────────┤
│          AssessmentService (State Management)               │
│  • CRUD operations on assessments                           │
│  • Question management                                      │
│  • Conditional rule logic evaluation                        │
│  • localStorage persistence                                │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│                    Data Models Layer                        │
├──────────────────────────────────────────────────────────────┤
│  Assessment          → Full assessment with metadata        │
│  Question            → Individual question definition       │
│  ConditionalRule     → Logic rule (if-then)                │
│  AssessmentCategory  → Enum for categories                 │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│              Storage Layer (browser localStorage)            │
├──────────────────────────────────────────────────────────────┤
│  Key: 'clinical_assessments'                               │
│  Value: JSON array of Assessment objects                    │
│  Lifetime: Browser session + persistent                    │
└──────────────────────────────────────────────────────────────┘
```

## State Management Architecture

### State Container: AssessmentService

```typescript
export class AssessmentService {
  // Global state signals
  private assessments$ = signal<Assessment[]>([]);
  private currentAssessment$ = signal<Assessment | null>(null);
  
  // Exposed as readonly
  getAssessments() { return this.assessments$.asReadonly(); }
  getCurrentAssessment() { return this.currentAssessment$.asReadonly(); }
}
```

### Data Flow

```
Component reads assessments$() → Creates view binding
         ↓
User interacts → Click button/submit form
         ↓
Component calls service method
         ↓
Service updates signal (assessment$.set() or .update())
         ↓
Dependent signals auto-update
         ↓
Component template re-renders
```

### Example: Add Question Flow

```
QuestionBuilderComponent.onAddQuestion()
  ↓
service.addQuestion()
  ↓
assessment$ = service.getCurrentAssessment()
  ↓
updated = {...assessment, questions: [...questions, newQuestion]}
  ↓
currentAssessment$.set(updated)
  ↓
QuestionListComponent receives updated array
  ↓
Template re-renders with new question
```

## Component Hierarchy

```
App (root)
├── DashboardComponent
│   ├── MatTable (assessment list)
│   ├── CreateAssessmentDialogComponent
│   │   ├── MatForm (name, category)
│   │   └── Submit dialog
│   └── Edit/Delete buttons
│
├── AssessmentDetailsComponent
│   ├── MatForm (metadata)
│   │   ├── Name input
│   │   ├── Category select
│   │   └── Description textarea
│   └── Next button → QuestionBuilder
│
├── QuestionBuilderComponent
│   ├── QuestionListComponent (left panel)
│   │   ├── Question items (clickable)
│   │   ├── Up/Down buttons (reorder)
│   │   ├── Delete buttons
│   │   └── Add button
│   │
│   └── Either:
│       ├── QuestionEditorComponent (right panel)
│       │   ├── Question text textarea
│       │   ├── Type select
│       │   ├── Required checkbox
│       │   ├── Options list (dynamic)
│       │   └── Add options field
│       │
│       └── ConditionalRuleEditorComponent
│           ├── Previous question select
│           ├── Equals operator (fixed)
│           ├── Answer value select
│           └── Save/Remove rule buttons
│
└── PreviewComponent
    ├── Question card
    │   ├── Single choice (radio)
    │   ├── Multi choice (checkboxes)
    │   └── Short text (input)
    ├── Progress bar
    └── Next/Back buttons
```

## Data Model Details

### Assessment Lifecycle

```typescript
// 1. CREATE
const assessment = createAssessment("Name", "Category");
// assessmentId: "1671234567890_abc12345"
// status: "Draft"
// questions: []

// 2. EDIT METADATA
assessment.name = "New Name";
assessment.description = "Updated description";

// 3. ADD QUESTIONS
assessment.questions.push(newQuestion);

// 4. SAVE TO SERVICE
assessmentService.saveCurrentAssessment(assessment);

// 5. PERSIST TO STORAGE
localStorage.setItem('clinical_assessments', JSON.stringify(assessments));
```

### Question Lifecycle

```typescript
// 1. CREATE
const question = createQuestion(generateId());
// id: "1671234567890_xyz78901"
// text: ""
// type: "single_choice"
// required: false
// options: []
// conditional: null

// 2. POPULATE
question.text = "Your question?";
question.options = ["Option 1", "Option 2"];
question.required = true;

// 3. ADD CONDITIONAL (optional)
question.conditional = {
  questionId: "ref_question_id",
  value: "Option 1"
};

// 4. UPDATE IN ASSESSMENT
assessmentService.updateQuestion(question);
```

## Conditional Logic Engine

### Rule Evaluation Algorithm

```typescript
evaluateConditionalRules(answers: Record<string, any>): Set<string> {
  const visibleQuestions = new Set<string>();
  
  assessment.questions.forEach((question, index) => {
    // Q0: Always visible
    if (index === 0) {
      visibleQuestions.add(question.id);
      return;
    }
    
    // No rule: Always visible
    if (!question.conditional) {
      visibleQuestions.add(question.id);
      return;
    }
    
    // Has rule: Check condition
    const { questionId, value } = question.conditional;
    const answerValue = answers[questionId];
    
    if (answerValue === value) {
      visibleQuestions.add(question.id);
    }
  });
  
  return visibleQuestions;
}
```

### Example Evaluation

```
Assessment:
  Q1: "Sex?" (Single) → No rule → Always visible
  Q2: "Cancer history?" (Single) → No rule → Always visible
  Q3: "Specify relatives" (Text) → Rule: If Q2="Yes" → Conditional

User answers:
  Q1: "Female"
  Q2: "No"

Evaluation:
  Q1: index=0 → Add to visible
  Q2: No rule → Add to visible
  Q3: Has rule, Q2="No", rule checks Q2="Yes" → NOT visible

Result: [Q1.id, Q2.id]
```

## State Update Patterns

### Pattern 1: Simple Update

```typescript
// Mutable update
question.text = "New text";
assessmentService.updateQuestion(question);

// Service: Creates new reference
const updated = {
  ...current,
  questions: current.questions.map(q =>
    q.id === question.id ? question : q
  )
};
currentAssessment$.set(updated);
```

### Pattern 2: Reorder

```typescript
const questions = [...current.questions];
const [removed] = questions.splice(fromIndex, 1);
questions.splice(toIndex, 0, removed);

const updated = { ...current, questions };
currentAssessment$.set(updated);
```

### Pattern 3: Delete with Cascade

```typescript
// Delete question
const updatedQuestions = current.questions.filter(q =>
  q.id !== questionId
);

// Clean up references
const cleanedQuestions = updatedQuestions.map(q => ({
  ...q,
  conditional: q.conditional?.questionId === questionId
    ? null
    : q.conditional
}));

const updated = { ...current, questions: cleanedQuestions };
currentAssessment$.set(updated);
```

## Performance Characteristics

### Time Complexity

| Operation | Complexity | Notes |
|-----------|-----------|-------|
| Load assessments | O(n) | n = assessments in storage |
| Add question | O(m) | m = questions in assessment |
| Update question | O(m) | m = questions in assessment |
| Delete question | O(m) | Cleanup: O(m²) worst case |
| Reorder | O(m) | m = questions in assessment |
| Evaluate conditionals | O(m) | Linear scan of questions |
| Preview render | O(m) | Conditional evaluation + render |

### Space Complexity

| Item | Size | Notes |
|------|------|-------|
| Assessment (avg) | ~5-10 KB | Depends on description length |
| Question (avg) | ~1-2 KB | With 3-5 options |
| localStorage (MVP) | ~1-5 MB | Browser limit usually 5-10 MB |

### Optimization Opportunities

1. **Memoize conditional evaluation** - Cache results while answers unchanged
2. **Virtual scrolling** - For 100+ questions in list
3. **Lazy load components** - Route-based code splitting
4. **ChangeDetectionStrategy.OnPush** - Manual change detection
5. **TrackBy functions** - Efficient list rendering

## Testing Architecture

### Unit Testing

```typescript
// Service tests
describe('AssessmentService', () => {
  it('should create assessment', () => {});
  it('should add question', () => {});
  it('should evaluate conditional rules', () => {});
  it('should persist to storage', () => {});
});

// Component tests
describe('QuestionBuilderComponent', () => {
  it('should render question list', () => {});
  it('should update question on save', () => {});
  it('should show conditional editor', () => {});
});
```

### Integration Testing

```typescript
// E2E flow tests
describe('Assessment Flow', () => {
  it('should create and build complete assessment', () => {});
  it('should preview with conditional logic', () => {});
  it('should persist data across reload', () => {});
});
```

## Error Handling Strategy

### Service Level

```typescript
private loadAssessments(): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      // Parse and process
    }
  } catch (error) {
    console.error('Failed to load:', error);
    // Graceful degradation
  }
}
```

### Component Level

```typescript
// Template validation
<div *ngIf="form.get('name')?.hasError('required')">
  Name required
</div>

// Error messages
<div *ngIf="formErrors.length > 0" class="error-messages">
  <div *ngFor="let error of formErrors">{{ error }}</div>
</div>
```

## Security Considerations

### Current MVP (Not Implemented)

- ❌ Authentication
- ❌ Authorization (RBAC)
- ❌ Data encryption
- ❌ HTTPS validation

### Recommendations for Production

1. **Authentication** - OAuth2/OIDC with IDP
2. **Authorization** - Role-based access (Admin, Clinician, Patient)
3. **API Security** - CSRF protection, rate limiting
4. **Data Security** - Encrypt sensitive fields, TLS in transit
5. **Audit Logging** - Track all assessment changes
6. **HIPAA Compliance** - If handling real patient data

## Future Architecture Changes

### Phase 2: Backend Integration

```
Components → HTTP Interceptors
          ↓
        API Service
          ↓
    REST/GraphQL API
          ↓
      Database (PostgreSQL)
```

### Phase 3: Real-time Collaboration

```
WebSocket Server
       ↓
Collaborative Service
       ↓
Conflict Resolution
       ↓
Optimistic Updates
```

### Phase 4: Advanced Features

```
Rich Text Editor → Question Types Service
       ↓
File Upload → Media Service
       ↓
Analytics → Analytics Service
       ↓
Report Generation → Report Service
```

## Debugging Guide

### Enable Debug Logging

```typescript
// In service:
private debug = true;

private debugLog(message: string, data?: any) {
  if (this.debug) {
    console.log(`[AssessmentService] ${message}`, data);
  }
}
```

### Inspect State

```typescript
// In component:
console.log('Current assessment:', this.assessment$());
console.log('Visible questions:', this.visibleQuestionIds());
console.log('Answers:', this.answers);
```

### localStorage Inspection

```javascript
// Browser console
localStorage.getItem('clinical_assessments') // View data
localStorage.removeItem('clinical_assessments') // Clear
JSON.parse(localStorage.getItem('clinical_assessments')) // Parse
```

---

**Architecture designed for MVP simplicity with clear upgrade path to enterprise-grade system.**
