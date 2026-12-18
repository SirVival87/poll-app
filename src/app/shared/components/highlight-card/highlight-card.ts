import { Component } from '@angular/core';
import { DeadlineBadge } from '../deadline-badge/deadline-badge';

@Component({
  imports: [DeadlineBadge],
  selector: 'app-highlight-card',
  styleUrl: './highlight-card.scss',
  templateUrl: './highlight-card.html',
})
export class HighlightCard {}
