import { Injectable, signal } from '@angular/core';
import { Assessment, createAssessment, generateId } from '../models/assessment';
import { Question, createQuestion } from '../models/question';
import { ConditionalRule } from '../models/conditional-rule';

const STORAGE_KEY = 'clinical_assessments';

/**
 * Service for managing assessments
 * Handles CRUD operations and state management with localStorage persistence
 */
@Injectable({
  providedIn: 'root'
})
export class AssessmentService {
  private assessments$ = signal<Assessment[]>([]);
  private currentAssessment$ = signal<Assessment | null>(null);

  constructor() {
    this.loadAssessments();
  }

  // ============ Public Methods ============

  /**
   * Get all assessments
   */
  getAssessments() {
    return this.assessments$.asReadonly();
  }

  /**
   * Get current assessment being edited
   */
  getCurrentAssessment() {
    return this.currentAssessment$.asReadonly();
  }

  /**
   * Load a specific assessment for editing
   */
  loadAssessment(assessmentId: string): void {
    const assessment = this.assessments$().find(a => a.assessmentId === assessmentId);
    if (assessment) {
      this.currentAssessment$.set({ ...assessment });
    }
  }

  /**
   * Create a new assessment
   */
  createAssessment(name: string, category: any): Assessment {
    const newAssessment = createAssessment(name, category);
    const updatedAssessments = [...this.assessments$(), newAssessment];
    this.assessments$.set(updatedAssessments);
    this.persist();
    this.currentAssessment$.set({ ...newAssessment });
    return newAssessment;
  }

  /**
   * Save or update the current assessment
   */
  saveCurrentAssessment(assessment: Assessment): void {
    const index = this.assessments$().findIndex(a => a.assessmentId === assessment.assessmentId);
    if (index >= 0) {
      const updated = { ...assessment, updatedAt: new Date() };
      const updatedAssessments = [...this.assessments$()];
      updatedAssessments[index] = updated;
      this.assessments$.set(updatedAssessments);
    }
    this.currentAssessment$.set({ ...assessment });
    this.persist();
  }

  /**
   * Delete an assessment
   */
  deleteAssessment(assessmentId: string): void {
    this.assessments$.set(this.assessments$().filter(a => a.assessmentId !== assessmentId));
    if (this.currentAssessment$()?.assessmentId === assessmentId) {
      this.currentAssessment$.set(null);
    }
    this.persist();
  }

  /**
   * Add a new question to current assessment
   */
  addQuestion(): Question {
    const current = this.currentAssessment$();
    if (!current) return createQuestion(generateId());

    const newQuestion = createQuestion(generateId());
    const updated = {
      ...current,
      questions: [...current.questions, newQuestion]
    };
    this.currentAssessment$.set(updated);
    return newQuestion;
  }

  /**
   * Update a question in current assessment
   */
  updateQuestion(question: Question): void {
    const current = this.currentAssessment$();
    if (!current) return;

    const updated = {
      ...current,
      questions: current.questions.map(q => q.id === question.id ? question : q)
    };
    this.currentAssessment$.set(updated);
  }

  /**
   * Delete a question from current assessment
   */
  deleteQuestion(questionId: string): void {
    const current = this.currentAssessment$();
    if (!current) return;

    const updatedQuestions = current.questions.filter(q => q.id !== questionId);
    
    // Remove conditional rules that reference the deleted question
    const cleanedQuestions = updatedQuestions.map(q => ({
      ...q,
      conditional: q.conditional?.questionId === questionId ? null : q.conditional
    }));

    const updated = {
      ...current,
      questions: cleanedQuestions
    };
    this.currentAssessment$.set(updated);
  }

  /**
   * Reorder questions (move question up or down)
   */
  reorderQuestions(fromIndex: number, toIndex: number): void {
    const current = this.currentAssessment$();
    if (!current) return;

    const questions = [...current.questions];
    const [removed] = questions.splice(fromIndex, 1);
    questions.splice(toIndex, 0, removed);

    const updated = {
      ...current,
      questions
    };
    this.currentAssessment$.set(updated);
  }

  /**
   * Set a conditional rule on a question
   */
  setConditionalRule(questionId: string, rule: ConditionalRule | null): void {
    const current = this.currentAssessment$();
    if (!current) return;

    const updated = {
      ...current,
      questions: current.questions.map(q =>
        q.id === questionId ? { ...q, conditional: rule } : q
      )
    };
    this.currentAssessment$.set(updated);
  }

  /**
   * Get questions that can be referenced in conditional rules
   * (excludes current question and only returns choice-type questions above it)
   */
  getAvailableQuestionsForConditional(currentQuestionId: string): Question[] {
    const current = this.currentAssessment$();
    if (!current) return [];

    const currentIndex = current.questions.findIndex(q => q.id === currentQuestionId);
    if (currentIndex <= 0) return [];

    return current.questions
      .slice(0, currentIndex)
      .filter(q => q.type !== 'short_text');
  }

  /**
   * Evaluate conditional rules for a set of answers
   * Returns array of question IDs that should be visible
   */
  evaluateConditionalRules(answers: Record<string, any>): Set<string> {
    const current = this.currentAssessment$();
    if (!current) return new Set();

    const visibleQuestions = new Set<string>();

    current.questions.forEach((question, index) => {
      // First question is always visible
      if (index === 0) {
        visibleQuestions.add(question.id);
        return;
      }

      // If no conditional rule, always visible
      if (!question.conditional) {
        visibleQuestions.add(question.id);
        return;
      }

      // Check if condition is met
      const { questionId, value } = question.conditional;
      const answerValue = answers[questionId];

      if (answerValue === value) {
        visibleQuestions.add(question.id);
      }
    });

    return visibleQuestions;
  }

  // ============ Private Methods ============

  /**
   * Load assessments from localStorage
   */
  private loadAssessments(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const assessments = JSON.parse(stored);
        // Convert date strings back to Date objects
        const processed = assessments.map((a: any) => ({
          ...a,
          createdAt: new Date(a.createdAt),
          updatedAt: new Date(a.updatedAt)
        }));
        this.assessments$.set(processed);
      }
    } catch (error) {
      console.error('Failed to load assessments from storage:', error);
    }
  }

  /**
   * Persist assessments to localStorage
   */
  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.assessments$()));
    } catch (error) {
      console.error('Failed to persist assessments:', error);
    }
  }

  /**
   * Clear all data (for testing/development)
   */
  clearAll(): void {
    this.assessments$.set([]);
    this.currentAssessment$.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }
}
