import { Component } from '@angular/core';
import { ResultBar } from '../result-bar/result-bar';

@Component({
  imports: [ResultBar],
  selector: 'app-survey-results',
  styleUrl: './survey-results.scss',
  templateUrl: './survey-results.html',
})
export class SurveyResults {}
