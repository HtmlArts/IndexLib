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

The database grants anonymous clients read-only access to books and folios. The
publishable client key is configured in the Pages build workflow; never use the
service-role key there. Annotations and user-imported publications remain in the
browser's IndexedDB.
