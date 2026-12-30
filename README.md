# IndexLib
Index Dictionary is a visual, structured way to understand the ideas shaping everyday life.

## Development

- `npm run dev` starts the React development app.
- `npm test` validates the handbook seed manifest.
- `npm run build` creates the standalone `HtmlArtsV1.html` release.

The standalone reader deploys to GitHub Pages with the `Deploy GitHub Pages` workflow.
GitHub Pages on the free tier requires a public repository. Set the Pages source to
GitHub Actions, then run the workflow manually for the first deployment.

## Supabase book storage

The handbook can be provisioned with the checked-in Supabase migrations:

1. Authenticate the Supabase CLI and link this project (`ruhjerldicdhberpndwk`).
2. Run `npm run db:generate-seed` when the source handbook changes.
3. Apply the migrations with `supabase db push`.
4. Add the project's public anon/publishable key as the repository Actions variable
   `SUPABASE_ANON_KEY`, then run or rerun the Pages workflow.

The database grants anonymous clients read-only access to books and folios. The
service-role key must never be added to the app or Pages build. Annotations
and user-imported publications remain in the browser's IndexedDB.
