/** Survey categories as shown in the "Sort by categories" dropdown (Figma). */
export const SURVEY_CATEGORIES = [
  'Team Activities',
  'Health & Wellness',
  'Gaming & Entertainment',
  'Education & Learning',
  'Lifestyle & Preferences',
  'Technology & Innovation',
] as const;

/** One of the fixed survey categories. */
export type SurveyCategory = (typeof SURVEY_CATEGORIES)[number];

/** Filter value: a category or all surveys. */
export type CategoryFilter = SurveyCategory | 'all';
