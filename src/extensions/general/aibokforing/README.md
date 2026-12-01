# AI Bokföring branding

Whitelabel branding for AI Bokföring on top of upstream Accounted. See `docs/WHITELABEL.md`.

- `index.ts` registers the brand values (name, legal entity, contacts, URL, colours).
- `manifest.json` has `"branding": true`, so `setup:extensions` lists it in the
  branding registry and the values apply on every page and API route.
- Logo and icons live in `public/aibokforing/` and are served as static files.
  Extension folders are not served over HTTP, so assets cannot live here.

To keep upstream syncs conflict-free, put fork changes in this folder or in new
files, not in edits to upstream files.
