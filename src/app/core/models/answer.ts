/** One answer option of a question (table "answers"). */
export interface Answer {
  id: number;
  question_id: number;
  text: string;
  position: number;
  votes: number;
}
