import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Question, QuestionType } from '../../../models/question';

@Component({
  selector: 'app-question-editor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatCardModule,
    MatTooltipModule
  ],
  templateUrl: './question-editor.component.html',
  styleUrl: './question-editor.component.scss'
})
export class QuestionEditorComponent implements OnChanges {
  @Input() question: Question | null = null;
  @Output() saveQuestion = new EventEmitter<Question>();

  form: FormGroup;
  questionTypes: QuestionType[] = ['single_choice', 'multi_choice', 'short_text'];
  newOptionText = '';
  formErrors: string[] = [];

  constructor(private formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      text: ['', Validators.required],
      type: ['single_choice'],
      required: [false]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['question'] && this.question) {
      this.form.patchValue({
        text: this.question.text,
        type: this.question.type,
        required: this.question.required
      });
    }
  }

  isChoiceType(): boolean {
    return this.form.get('type')?.value !== 'short_text';
  }

  onAddOption(text: string): void {
    if (text.trim() && this.question) {
      const options = [...this.question.options, text.trim()];
      this.question = { ...this.question, options };
    }
  }

  onRemoveOption(index: number): void {
    if (this.question) {
      const options = this.question.options.filter((_, i) => i !== index);
      this.question = { ...this.question, options };
    }
  }

  onSave(): void {
    this.formErrors = [];

    if (!this.form.valid) {
      this.formErrors.push('Question text is required');
      return;
    }

    if (this.isChoiceType() && this.question && this.question.options.length === 0) {
      this.formErrors.push('At least one option is required for choice questions');
      return;
    }

    if (this.question) {
      const updated: Question = {
        ...this.question,
        text: this.form.get('text')?.value,
        type: this.form.get('type')?.value,
        required: this.form.get('required')?.value
      };
      this.saveQuestion.emit(updated);
    }
  }

  getTypeLabel(type: QuestionType): string {
    const labels: Record<QuestionType, string> = {
      single_choice: 'Single Choice (Radio)',
      multi_choice: 'Multi Choice (Checkboxes)',
      short_text: 'Short Text'
    };
    return labels[type];
  }
}
