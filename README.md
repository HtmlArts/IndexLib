# IndexLib
Index Dictionary is a visual, structured way to understand the ideas shaping everyday life.

## Development

- `npm run dev` starts the React development app.
- `npm test` validates the handbook seed manifest.
- `npm run build` creates the standalone `HtmlArtsV1.html` release.

The repository is kept private. Import it into Cloudflare Pages using Git integration.
Use `npm run build:cloudflare` as the build command and `site-dist` as the output
directory; `wrangler.toml` records the Pages output directory for Wrangler deployments.

## Supabase book storage

The handbook can be provisioned with the checked-in Supabase migrations:

1. Authenticate the Supabase CLI and link this project (`ruhjerldicdhberpndwk`).
2. Run `npm run db:generate-seed` when the source handbook changes.
3. Apply the migrations with `supabase db push`.
4. Add the project's public anon/publishable key as the Cloudflare Pages environment
   variable `VITE_SUPABASE_ANON_KEY`, then redeploy.

The database grants anonymous clients read-only access to books and folios. The
service-role key must never be added to the app or Pages build. Annotations
and user-imported publications remain in the browser's IndexedDB.
