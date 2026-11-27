# Dheeraj Anumala — portfolio

Personal portfolio at **https://dheerajanumala.com/**.

The site includes Projects, Profile, Ideas, and case studies for Baton, MergeWhy, and Reviewed Actions. It is static HTML, CSS, and JavaScript with no application server, database, or API keys. The Ideas page labels concepts separately from working projects. The approval demonstration runs locally in the browser.

## Make a change

- Edit page content and shared navigation in `build.py`.
- Edit the theme in `dist/style.css` and the interactive illustration in `dist/site.js`.
- Keep font licensing in `dist/fonts/` when distributing assets.

Build and preview with Python 3.9 or later:

```sh
python3 build.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8765/. Commit the source and regenerated HTML together.

## Cloudflare Pages

Cloudflare builds this repository using:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `python3 build.py` |
| Build output directory | `dist` |
| Root directory | Repository root |

The native GitHub connection is being configured as part of this migration. Once connected, pushes to `main` publish production updates automatically, and other branches can produce preview deployments. Deployment status appears in Cloudflare and on the GitHub commit.

Both `dheerajanumala.com` and `www.dheerajanumala.com` belong to this portfolio. Domain registration remains at GoDaddy, with DNS managed by Cloudflare. No DNS changes are needed for routine content updates.

Cloudflare redirects `.html` links to extensionless paths. Keep the primary domain in canonical metadata and the sitemap. Default Cloudflare email obfuscation may rewrite contact links and insert a decoding script in the served HTML.

## Verification

Before publishing, run:

```sh
python3 build.py
node --check dist/site.js
git diff --check
```

Check the seven pages, their links and images, mobile layout, and both outcomes of the approval demonstration. The prior React implementation and GitHub Pages workflow remain available in Git history before this migration.
