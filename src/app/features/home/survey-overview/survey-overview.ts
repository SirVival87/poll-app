import { Component } from '@angular/core';
import { SurveyTabs } from '../survey-tabs/survey-tabs';
import { CategoryFilter } from '../category-filter/category-filter';
import { SurveyListItem } from '../../../shared/components/survey-list-item/survey-list-item';

@Component({
  imports: [SurveyTabs, CategoryFilter, SurveyListItem],
  selector: 'app-survey-overview',
  styleUrl: './survey-overview.scss',
  templateUrl: './survey-overview.html',
})
export class SurveyOverview {}
