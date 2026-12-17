import { SurveyCategory } from './category';

/** Data of a new question before it is saved. */
export interface QuestionDraft {
  text: string;
  allowMultiple: boolean;
  answers: string[];
}

/** Data of a new survey from the create dialog, before it is saved. */
export interface SurveyDraft {
  title: string;
  description: string;
  category: SurveyCategory | null;
  endDate: string | null;
  questions: QuestionDraft[];
}
