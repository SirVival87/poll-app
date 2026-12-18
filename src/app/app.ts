import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { CreateSurveyDialog } from './features/create-survey/create-survey-dialog/create-survey-dialog';

@Component({
  imports: [RouterOutlet, Header, CreateSurveyDialog],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
