import { SurveyCategory } from './category';
import { Question } from './question';

/** A survey with its questions (table "surveys"). end_date is optional (checklist, user story 3). */
export interface Survey {
  id: number;
  title: string;
  description: string | null;
  category: SurveyCategory;
  end_date: string | null;
  created_at: string;
  questions: Question[];
}

/** Which list the home page shows. */
export type SurveyTab = 'active' | 'past';
