import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { AssessmentService } from '../../services/assessment.service';
import { Assessment } from '../../models/assessment';
import { Question } from '../../models/question';
import { QuestionListComponent } from './question-list/question-list.component';
import { QuestionEditorComponent } from './question-editor/question-editor.component';
import { ConditionalRuleEditorComponent } from '../conditional-rule-editor/conditional-rule-editor.component';
import { ConfirmDialogComponent, ConfirmDialogData } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-question-builder',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatCardModule,
    MatDialogModule,
    QuestionListComponent,
    QuestionEditorComponent,
    ConditionalRuleEditorComponent,
    ConfirmDialogComponent
  ],
  templateUrl: './question-builder.component.html',
  styleUrl: './question-builder.component.scss'
})
export class QuestionBuilderComponent implements OnInit {
  private assessmentService = inject(AssessmentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private dialog = inject(MatDialog);
  
  assessment$ = this.assessmentService.getCurrentAssessment();
  selectedQuestion: Question | null = null;
  showConditionalEditor = false;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.assessmentService.loadAssessment(params['id']);
      }
    });
  }

  onAddQuestion(): void {
    this.assessmentService.addQuestion();
    // Select the newly added question
    const current = this.assessment$();
    if (current && current.questions.length > 0) {
      this.selectedQuestion = current.questions[current.questions.length - 1];
    }
  }

  onSelectQuestion(question: Question): void {
    this.selectedQuestion = question;
    this.showConditionalEditor = false;
  }

  onSaveQuestion(question: Question): void {
    this.assessmentService.updateQuestion(question);
    this.selectedQuestion = question;
  }

  onDeleteQuestion(questionId: string): void {
    const dialogData: ConfirmDialogData = {
      title: 'Delete Question',
      message: 'Are you sure you want to delete this question? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      isDangerous: true,
      icon: 'delete'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.assessmentService.deleteQuestion(questionId);
        if (this.selectedQuestion?.id === questionId) {
          this.selectedQuestion = null;
        }
      }
    });
  }

  onMoveQuestion(event: { from: number; to: number }): void {
    this.assessmentService.reorderQuestions(event.from, event.to);
  }

  onEditConditionalRule(): void {
    this.showConditionalEditor = true;
  }

  onSaveConditionalRule(rule: any): void {
    if (this.selectedQuestion) {
      this.assessmentService.setConditionalRule(this.selectedQuestion.id, rule);
      this.selectedQuestion = { ...this.selectedQuestion, conditional: rule };
      this.showConditionalEditor = false;
    }
  }

  onBack(): void {
    this.router.navigate(['/']);
  }

  onPreview(): void {
    const assessment = this.assessment$();
    if (assessment) {
      this.router.navigate(['/assessments', assessment.assessmentId, 'preview']);
    }
  }

  onSaveAndExit(): void {
    const assessment = this.assessment$();
    if (assessment) {
      this.assessmentService.saveCurrentAssessment(assessment);
      this.router.navigate(['/']);
    }
  }
}
