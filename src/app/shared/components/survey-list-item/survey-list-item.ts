import { Component } from '@angular/core';
import { DeadlineBadge } from '../deadline-badge/deadline-badge';

@Component({
  imports: [DeadlineBadge],
  selector: 'app-survey-list-item',
  styleUrl: './survey-list-item.scss',
  templateUrl: './survey-list-item.html',
})
export class SurveyListItem {}
