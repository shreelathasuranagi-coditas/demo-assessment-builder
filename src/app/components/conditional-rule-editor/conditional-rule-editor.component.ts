import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AssessmentService } from '../../services/assessment.service';
import { Question } from '../../models/question';
import { ConditionalRule } from '../../models/conditional-rule';

@Component({
  selector: 'app-conditional-rule-editor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './conditional-rule-editor.component.html',
  styleUrl: './conditional-rule-editor.component.scss'
})
export class ConditionalRuleEditorComponent implements OnInit {
  @Input() question: Question | null = null;
  @Input() availableQuestions: Question[] = [];
  @Output() save = new EventEmitter<ConditionalRule | null>();
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup;
  availableOptions: string[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private assessmentService: AssessmentService
  ) {
    this.form = this.formBuilder.group({
      questionId: ['', Validators.required],
      value: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.question?.conditional) {
      this.form.patchValue({
        questionId: this.question.conditional.questionId,
        value: this.question.conditional.value
      });
      this.updateAvailableOptions();
    }
  }

  getAvailableQuestionsForRule(): Question[] {
    if (!this.question) return [];
    const currentIndex = this.availableQuestions.findIndex(q => q.id === this.question!.id);
    if (currentIndex <= 0) return [];

    return this.availableQuestions
      .slice(0, currentIndex)
      .filter(q => q.type !== 'short_text');
  }

  onQuestionChange(): void {
    this.form.patchValue({ value: '' });
    this.updateAvailableOptions();
  }

  private updateAvailableOptions(): void {
    const questionId = this.form.get('questionId')?.value;
    const selectedQuestion = this.availableQuestions.find(q => q.id === questionId);
    this.availableOptions = selectedQuestion?.options || [];
  }

  onSave(): void {
    if (this.form.valid) {
      const rule: ConditionalRule = {
        questionId: this.form.get('questionId')?.value,
        value: this.form.get('value')?.value
      };
      this.save.emit(rule);
    }
  }

  onRemoveRule(): void {
    this.save.emit(null);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
