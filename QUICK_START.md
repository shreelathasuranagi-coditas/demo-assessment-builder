# Clinical Assessment Builder - Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Start the Server
```bash
npm start
```
The app opens at `http://localhost:4200`

### 2. Create Your First Assessment

**Step 1: Click "Create New Assessment"**
- Enter Name: "Intake Form"
- Select Category: "Oncology"
- Click "Create"

**Step 2: Fill Assessment Details**
- Name: "Oncology Intake Form"
- Description: "Initial patient intake for oncology clinic"
- Click "Next: Build Questions"

**Step 3: Add Questions**

*Question 1: Single Choice*
- Text: "What is your biological sex?"
- Type: Single Choice
- Options: Male, Female, Other
- Required: ✓ (checked)
- Click "Save Question"

*Question 2: Multi Choice*
- Text: "Select any family history of cancer:"
- Type: Multi Choice
- Options: Breast Cancer, Colon Cancer, Lung Cancer, None
- Required: ✓ (checked)
- Click "Save Question"

*Question 3: Short Text (with conditional)*
- Text: "Please describe your family cancer history:"
- Type: Short Text
- Required: ✗ (unchecked)
- Click "Save Question"
- Click "Add Rule"
- Reference: Q2 (family history)
- If equals: "Breast Cancer" (select one option)
- Click "Save Rule"

**Step 4: Reorder (Optional)**
- Use up/down arrows to arrange questions
- Each question shows its number and type

**Step 5: Preview**
- Click "Preview" button
- Answer questions to see conditional logic
- Notice Q3 only appears when "Breast Cancer" is selected
- Click "Close Preview"

**Step 6: Save**
- Click "Save & Exit"
- Redirected to dashboard
- Your assessment is saved

---

## 🎯 Common Tasks

### Edit an Assessment
1. From Dashboard, click the pencil icon
2. Returns to details page
3. Make changes and click "Next"
4. Edit questions in builder
5. Click "Save & Exit"

### Reorder Questions
1. In Question Builder, use arrow buttons next to each question
2. Up arrow moves question up (disabled if first)
3. Down arrow moves question down (disabled if last)
4. Numbers auto-update

### Add Conditional Logic
1. Select a question (can't be first question)
2. Scroll down to "Conditional Logic" section
3. Click "Add Rule"
4. Choose a previous question
5. Select the answer value that triggers this question
6. Click "Save Rule"

### Remove Conditional Logic
1. Select question with rule
2. Click "Edit Rule"
3. Click "Remove Rule"

### Delete a Question
1. In Question Builder, click the trash icon
2. Confirm deletion
3. Any rules referencing this question auto-clear

### Delete an Assessment
1. From Dashboard, click the trash icon next to assessment
2. Confirm deletion
3. All questions deleted

### Preview as Patient
1. From Question Builder, click "Preview"
2. Full-screen patient view
3. Navigate with Next/Back buttons
4. Required questions block progression
5. Close to return to editor

---

## 📊 Data Saved Automatically

✅ Assessment metadata (name, category, description)
✅ Questions and their properties
✅ Answer options
✅ Required flags
✅ Question order
✅ Conditional rules
✅ Last updated timestamp

**Storage:** Browser localStorage (survives browser restart)

---

## ⚠️ Important Notes

### Question Type Rules
- **Single Choice**: Select ONE answer (radio button)
- **Multi Choice**: Select MULTIPLE answers (checkboxes)
- **Short Text**: Free-form text response

### Conditional Logic Rules
- Only one rule per question
- Rule must reference a PREVIOUS question
- Only choice-type questions can be referenced
- Rule uses exact match (equals)
- If referenced question is deleted, rule auto-clears

### Required Questions
- Checked = Must answer to proceed in preview
- Unchecked = Optional
- Affects preview navigation only

### Reordering
- Use arrow buttons (no drag-drop in MVP)
- Can't move first question up or last question down
- Changes apply immediately

---

## 🎨 UI Overview

### Dashboard
- Table of all assessments
- Status (all show "Draft" in MVP)
- Last updated date
- Edit/Delete buttons
- Create button (top right)

### Assessment Details
- Step 1 of the flow
- Enter name, category, description
- Next button goes to question builder

### Question Builder
- **Left panel**: List of questions with numbers
- **Right panel**: Edit selected question
- Add options for choice questions
- Toggle required checkbox
- Add conditional rule button

### Preview Mode
- Full-screen patient experience
- Shows one question at a time
- Progress bar at top
- Next/Back buttons
- Conditional questions appear/disappear dynamically

---

## 🔧 Troubleshooting

**Assessment not saving?**
- Check browser localStorage is enabled
- Try refreshing page
- Check console for errors (F12)

**Questions disappearing?**
- Refresh the page
- Check browser localStorage isn't full
- Data should persist across sessions

**Conditional rule not working?**
- Verify you referenced a PREVIOUS question
- Check the answer value exactly matches an option
- Refresh preview to see changes

**Can't add rule?**
- Can't add rule to first question
- Can only reference previous questions (above current one)
- If no eligible questions above, "Add Rule" might not appear

---

## 📚 Example Assessment

### "Hereditary Cancer Screening"

**Q1: Biological Sex**
- Type: Single Choice
- Options: Male, Female, Other
- Required: Yes

**Q2: Family History of Cancer?**
- Type: Single Choice
- Options: Yes, No, Unknown
- Required: Yes

**Q3: Specify Relatives Affected**
- Type: Short Text
- Required: No
- Rule: Show IF Q2 = "Yes"

**Q4: Have you been diagnosed with cancer?**
- Type: Single Choice
- Options: Yes, No
- Required: Yes

**Q5: Type of Cancer**
- Type: Multi Choice
- Options: Breast, Colon, Ovarian, Lung, Other
- Required: No
- Rule: Show IF Q4 = "Yes"

---

## 💡 Pro Tips

1. **Batch add options**: Add one option at a time, using Enter to quickly add multiple
2. **Preview often**: Use preview mode while building to verify flow
3. **Draft early**: Assessment auto-saves, so save & exit frequently
4. **Delete & re-add**: If options get messy, delete and re-add the question
5. **Start simple**: Build basic questions first, then add conditional logic

---

## 🎓 Learning the UI

1. **First time?** Create a simple 2-question assessment to learn
2. **Then try**: Adding options and conditional rules
3. **Finally**: Build a realistic intake form with 5-10 questions

The UI is intuitive and forgiving - feel free to explore and delete assessments to practice!

---

**Happy Assessment Building! 🏥**
