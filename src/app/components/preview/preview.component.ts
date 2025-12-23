import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment } from '../../models/assessment';
import { Question } from '../../models/question';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatRadioModule,
    MatCheckboxModule,
    MatInputModule,
    MatFormFieldModule,
    MatDividerModule
  ],
  templateUrl: './preview.component.html',
  styleUrl: './preview.component.scss'
})
export class PreviewComponent implements OnInit {
  private assessmentService = inject(AssessmentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  
  assessment$ = this.assessmentService.getCurrentAssessment();
  currentQuestionIndex = signal(0);
  answers: Record<string, any> = {};
  visibleQuestionIds = signal<Set<string>>(new Set());

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.assessmentService.loadAssessment(params['id']);
      }
    });

    // Update visible questions when answers change
    this.updateVisibleQuestions();
  }

  getVisibleQuestions(): Question[] {
    const assessment = this.assessment$();
    if (!assessment) return [];

    return assessment.questions.filter(q =>
      this.visibleQuestionIds().has(q.id)
    );
  }

  getCurrentQuestion(): Question | null {
    const visibleQuestions = this.getVisibleQuestions();
    return visibleQuestions[this.currentQuestionIndex()] || null;
  }

  updateVisibleQuestions(): void {
    const assessment = this.assessment$();
    if (!assessment) return;

    const visible = this.assessmentService.evaluateConditionalRules(this.answers);
    this.visibleQuestionIds.set(visible);
  }

  onAnswerChange(): void {
    this.updateVisibleQuestions();

    const visibleQuestions = this.getVisibleQuestions();
    if (this.currentQuestionIndex() >= visibleQuestions.length) {
      this.currentQuestionIndex.set(Math.max(0, visibleQuestions.length - 1));
    }
  }

  onNext(): void {
    const visibleQuestions = this.getVisibleQuestions();
    if (this.currentQuestionIndex() < visibleQuestions.length - 1) {
      this.currentQuestionIndex.update(i => i + 1);
    }
  }

  onBack(): void {
    if (this.currentQuestionIndex() > 0) {
      this.currentQuestionIndex.update(i => i - 1);
    }
  }

  onClose(): void {
    const assessment = this.assessment$();
    if (assessment) {
      this.router.navigate(['/assessments', assessment.assessmentId, 'questions']);
    }
  }

  getProgressPercentage(): number {
    const visibleQuestions = this.getVisibleQuestions();
    if (visibleQuestions.length === 0) return 0;
    return Math.round(((this.currentQuestionIndex() + 1) / visibleQuestions.length) * 100);
  }

  isAnswered(question: Question): boolean {
    const answer = this.answers[question.id];
    if (question.type === 'multi_choice' && Array.isArray(answer)) {
      return answer.length > 0;
    }
    return answer !== undefined && answer !== null && answer !== '';
  }

  isLastQuestion(): boolean {
    const visibleQuestions = this.getVisibleQuestions();
    return this.currentQuestionIndex() === visibleQuestions.length - 1;
  }

  canProceed(): boolean {
    const current = this.getCurrentQuestion();
    if (!current) return false;

    if (!current.required) return true;

    return this.isAnswered(current);
  }
}
