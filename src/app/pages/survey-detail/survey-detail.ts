import { Component } from '@angular/core';
import { SurveyInfo } from '../../features/survey/survey-info/survey-info';
import { QuestionVote } from '../../features/survey/question-vote/question-vote';
import { SurveyResults } from '../../features/survey/survey-results/survey-results';

@Component({
  imports: [SurveyInfo, QuestionVote, SurveyResults],
  selector: 'app-survey-detail',
  styleUrl: './survey-detail.scss',
  templateUrl: './survey-detail.html',
})
export class SurveyDetail {}
