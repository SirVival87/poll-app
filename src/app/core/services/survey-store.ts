import { Service, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase-client';
import { Survey } from '../models/survey';

@Service()
export class SurveyStore {
  supabase = inject(SupabaseService);
  surveys = signal<Survey[]>([]);

  /** Loads all surveys with their questions and answers into the surveys signal. */
  async loadSurveys(): Promise<void> {
    const { data, error } = await this.supabase.client
      .from('surveys')
      .select('*, questions(*, answers(*))');
    if (error) {
      console.error(error);
      return;
    }
    this.surveys.set(data as Survey[]);
  }
}
