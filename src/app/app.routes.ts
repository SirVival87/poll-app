import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { SurveyDetail } from './pages/survey-detail/survey-detail';

/** The create dialog is an overlay on the home page, not a route (checklist, user story 3). */
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'survey/:id', component: SurveyDetail },
  { path: '**', redirectTo: '' },
];
