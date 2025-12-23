import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Question } from '../../../models/question';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule, MatListModule, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './question-list.component.html',
  styleUrl: './question-list.component.scss'
})
export class QuestionListComponent {
  @Input() questions: Question[] = [];
  @Input() selectedQuestionId: string | null = null;

  @Output() selectQuestion = new EventEmitter<Question>();
  @Output() deleteQuestion = new EventEmitter<string>();
  @Output() moveQuestion = new EventEmitter<{ from: number; to: number }>();
  @Output() addQuestion = new EventEmitter<void>();

  getTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      single_choice: 'Single Choice',
      multi_choice: 'Multi Choice',
      short_text: 'Short Text'
    };
    return labels[type] || type;
  }

  getTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      single_choice: 'radio_button_checked',
      multi_choice: 'check_box',
      short_text: 'notes'
    };
    return icons[type] || 'help';
  }

  onSelectQuestion(question: Question): void {
    this.selectQuestion.emit(question);
  }

  onDeleteQuestion(questionId: string, event: Event): void {
    event.stopPropagation();
    this.deleteQuestion.emit(questionId);
  }

  onMoveUp(index: number, event: Event): void {
    event.stopPropagation();
    if (index > 0) {
      this.moveQuestion.emit({ from: index, to: index - 1 });
    }
  }

  onMoveDown(index: number, event: Event): void {
    event.stopPropagation();
    if (index < this.questions.length - 1) {
      this.moveQuestion.emit({ from: index, to: index + 1 });
    }
  }

  getPreviewText(question: Question): string {
    return question.text || '(Untitled Question)';
  }

  getRequiredIndicator(required: boolean): string {
    return required ? '*' : '';
  }
}
