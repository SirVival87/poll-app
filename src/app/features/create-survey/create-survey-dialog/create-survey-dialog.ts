import { Component } from '@angular/core';
import { QuestionEditor } from '../question-editor/question-editor';
import { PublishConfirmation } from '../publish-confirmation/publish-confirmation';

@Component({
  imports: [QuestionEditor, PublishConfirmation],
  selector: 'app-create-survey-dialog',
  styleUrl: './create-survey-dialog.scss',
  templateUrl: './create-survey-dialog.html',
})
export class CreateSurveyDialog {}
