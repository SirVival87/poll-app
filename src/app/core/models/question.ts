import { Answer } from './answer';

/** One question of a survey (table "questions"). */
export interface Question {
  id: number;
  survey_id: number;
  text: string;
  allow_multiple: boolean;
  position: number;
  answers: Answer[];
}
