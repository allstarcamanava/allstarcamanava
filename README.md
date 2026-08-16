# Rotary E-Club of All Star CAMANAVA — Website

A single-page site (`index.html`) built as one file with inline CSS/JS,
running through Jekyll (for GitHub Pages) with TinaCMS layered on top
so the club's actual content — bulletins, services, club history, and
contact info — can be edited through a form-based UI instead of code.

## How it's structured

- **`index.html`** — the entire site shell: markup, `<style>`, `<script>`.
  Front matter (`layout: null`) makes Jekyll render it standalone. All
  editable copy is pulled in via Liquid from the files below, not
  hardcoded.
- **`_data/site.yml`** — hero headline, about intro/quote, the home
  stat card, and all contact info (email, phone, service area, Facebook).
- **`_data/services.yml`** — the six cards on the Services page.
- **`_data/history.yml`** — the Club History timeline on the About page.
- **`_data/bulletin.yml`** — the bulletin post list on the Home page.
- **`tina/config.ts`** — tells TinaCMS how to present those four YAML
  files as editable forms. Tina never touches `index.html` — it only
  ever reads/writes the `_data/*.yml` files, so Jekyll and Tina stay
  completely decoupled.
- **`_config.yml`** — Jekyll site settings (see `baseurl` note below).
- **`Gemfile`** / **`package.json`** — Ruby and Node dependencies for
  Jekyll and Tina respectively.

## Editing content

### Locally

```bash
bundle install        # Jekyll + GitHub Pages gem
npm install            # TinaCMS
npm run dev             # starts Tina + `jekyll serve` together
```

Then open **`http://localhost:4000/admin/index.html`** — that's the
Tina editor. Pick a section (Site Settings, Services, Club History,
Home Bulletin), edit the fields, and save; changes are written
straight to the `_data/*.yml` files on disk. Refresh the site tab to
see them.

### On the live site

Editing directly on the deployed site (instead of locally) needs a
free [TinaCloud](https://app.tina.io) project, since GitHub Pages only
serves static files and has no backend for Tina to talk to. Roughly:

1. Create a project at [app.tina.io](https://app.tina.io) and connect
   this GitHub repo.
2. Set the `TINA_CLIENT_ID` and `TINA_TOKEN` values it gives you as
   repository secrets / build-time env vars.
3. Add a build step that runs `npx tinacms build` before `jekyll build`
   (see `package.json`'s `build` script) so the compiled admin app is
   published alongside the site at `/admin`.

Tina's official walkthroughs cover this in more depth and may have
changed since this was written — check **tina.io/docs/frameworks/jekyll**
and **tina.io/docs/tinacloud/deployment-options/github-pages** for the
current steps before you deploy.

## Local Jekyll preview (without Tina)

```bash
bundle exec jekyll serve
```

Open `http://localhost:4000`.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In **Settings → Pages**, set the source to the branch you pushed —
   GitHub Pages builds Jekyll sites automatically.
3. Set `baseurl` in `_config.yml`:
   - Repo named `<your-username>.github.io`, or using a custom domain
     → leave `baseurl: ""`.
   - Any other repo name (served at
     `https://<username>.github.io/<repo-name>/`) → set
     `baseurl: "/<repo-name>"`.

The on-page JavaScript router reads `site.baseurl` at build time, so
in-page navigation and the browser back/forward buttons keep working
either way.

## Still-placeholder content

Editable now through `_data/site.yml` (or the Tina "Site Settings"
form), but currently placeholder values:

- **Email** — `info@rotaryecluballstarcamanava.org`
- **Phone** — `phone_available: false`, so the Contact page shows a
  disabled button. Flip it to `true` and fill in `phone_number` once
  you have one.
- **Service area / address** — a placeholder note.
