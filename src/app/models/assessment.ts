import { Question } from './question';

export type AssessmentStatus = 'Draft' | 'Published';
export type AssessmentCategory = 'Oncology' | 'Hereditary Cancer' | 'Reproductive Health' | 'Other';

/**
 * Assessment Model
 * Top-level model representing a complete assessment
 */
export interface Assessment {
  assessmentId: string;
  name: string;
  category: AssessmentCategory;
  description: string;
  status: AssessmentStatus;
  questions: Question[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Create a new assessment with default values
 */
export function createAssessment(name: string, category: AssessmentCategory): Assessment {
  const now = new Date();
  return {
    assessmentId: generateId(),
    name,
    category,
    description: '',
    status: 'Draft',
    questions: [],
    createdAt: now,
    updatedAt: now
  };
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
