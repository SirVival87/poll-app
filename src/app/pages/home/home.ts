import { Component } from '@angular/core';
import { Hero } from '../../features/home/hero/hero';
import { EndingSoon } from '../../features/home/ending-soon/ending-soon';
import { SurveyOverview } from '../../features/home/survey-overview/survey-overview';

@Component({
  imports: [Hero, EndingSoon, SurveyOverview],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
