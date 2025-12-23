import { ConditionalRule } from './conditional-rule';

export type QuestionType = 'single_choice' | 'multi_choice' | 'short_text';

/**
 * Question Model
 * Represents a single question in an assessment
 */
export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  required: boolean;
  options: string[]; // For choice-based questions
  conditional: ConditionalRule | null;
}

/**
 * Create a new question with default values
 */
export function createQuestion(id: string): Question {
  return {
    id,
    text: '',
    type: 'single_choice',
    required: false,
    options: [],
    conditional: null
  };
}
