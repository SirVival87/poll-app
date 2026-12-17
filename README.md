# Poll App

Survey app built with Angular 22, TypeScript and SCSS for the Developer Akademie course.
Users create surveys, vote and see the results live (Supabase Realtime).

## Start

```bash
npm install
npm start
```

The app runs on http://localhost:4200.

## Structure

| Folder | Content |
| --- | --- |
| `src/app/core/models` | Interfaces and types (survey, question, answer, category) |
| `src/app/core/services` | Supabase client, survey store, voting, survey creation |
| `src/app/layout` | Header |
| `src/app/pages` | Routed pages: home, survey detail |
| `src/app/features` | Building blocks of the pages (home, survey, create survey) |
| `src/app/shared` | Reusable components (cards, list item, deadline badge) |
| `src/styles` | Fonts, design tokens, breakpoints, animations, reset |
| `public/fonts` | Self-hosted fonts (Nerko One, Mulish, Nokora) |

## Conventions

- One task per function, at most 12 lines.
- TSDoc in English on every function and class.
- Animations only in SCSS.
- Fonts are self-hosted, never loaded from Google.