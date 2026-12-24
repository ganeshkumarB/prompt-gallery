# Prompt Gallery

AI prompts for designers, each shown with its real result. A static site: no database, login or AI calls.

- **Add a prompt:** see [GUIDE.md](GUIDE.md)
- **Preview with drafts:** `npm run preview`, then http://localhost:8820
- **Check the prompt files:** `npm run check`. **Tests:** `npm test`
- **Live build:** `npm run build` writes `_site/`

| Where | What |
|---|---|
| `prompts/` | The content, one file each |
| `site.json` | Name, web address, analytics code |
| `src/` | Styles and browser code |
| `build.js`, `lib/prompts.js` | Page builder and entry checker |

## Go live (once)

1. Push this folder to a public GitHub repository.
2. In the repository: Settings, Pages, Source: **GitHub Actions**. Set the custom domain to the address in `site.json`.
3. At your domain provider, add a `CNAME` record: name `prompts`, value `ganeshkumarb.github.io`.
4. When GitHub says the domain is ready, turn on **Enforce HTTPS**.

## Analytics

Create a free account at goatcounter.com and put your code (the part before `.goatcounter.com`) in `site.json`. No cookies are set. What you can read there:

| Number | Where |
|---|---|
| Visits | All pages |
| Prompt views | Pages starting `/p/` |
| Copies | Events starting `copy/` |
| Searches with no results | Events starting `search-none/` |

Text people type into blanks is never sent. A search with no results sends the words only if they are plain letters, otherwise `search-none/other`.

## Test runs

`runs/` holds the exact prompt and untouched answer for each result made on 24 December 2026: one run each, first answer kept, Claude Sonnet 5.6 through the Claude Code command line with tools, settings and project notes off. The interview notes and project notes used as input were made up. The site build does not use this folder.
