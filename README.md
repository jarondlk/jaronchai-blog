# Jaronchai Blog

Personal portfolio and writing archive for Jaronchai Dilokkalayakul, built with Jekyll and the Minima theme.

The site is intentionally content-driven: Markdown pages and posts provide the writing, Liquid templates assemble the homepage and archive views, and Sass partials provide the visual layer.

## Local Development

Use Ruby through rbenv. This repository pins Ruby in `.ruby-version`.

```sh
make install
make build
make test
make serve
```

The Makefile uses `rbenv exec bundle` when rbenv is available, which keeps the project on the pinned Ruby even if the system `bundle` appears earlier in `PATH`.

`make test` builds the site and checks generated HTML, internal links, images, and scripts without relying on external websites. The same check runs in GitHub Actions on pushes and pull requests.

The preview server defaults to <http://127.0.0.1:4001/> because port `4000` is often used by other local Jekyll projects. Override it when needed:

```sh
make serve PORT=4000
```

## Project Map

- `_config.yml`: site metadata, navigation, plugins, and global settings.
- `index.markdown`: homepage content and homepage-specific Liquid sections.
- `pages/`: standalone pages such as About, Now, Talks, Resume, Writings, and Metadata.
- `_posts/`: published writing posts, project writeups, and older archive entries kept in the main writing collection.
- `_data/talks.yml`: structured talk metadata used by the homepage and talks page.
- `_layouts/`: default, page, and post layouts.
- `_includes/`: reusable Liquid fragments for the document head, navigation, footer, analytics, and talk records.
- `_sass/` and `assets/main.scss`: Minima overrides and site styling.
- `assets/`: images, PDFs, talks, documents, and static files.

## Notes For Future Updates

- Edit source files, not `_site/`; Jekyll regenerates `_site/` during builds.
- Keep generated folders such as `_site/` and `.jekyll-cache/` out of version control.
- Mark selected writing with `featured: true` in front matter.
- Mark selected work with `project: true` in front matter.
- Add or update talk entries in `_data/talks.yml`.
- After adding talk photos, run `make thumbs` to create the 900px display copies in `assets/talks/thumbs/` (macOS `sips`). The originals open full-size in the image viewer. An image entry can be a path or `{ src, alt }` for custom alt text; a talk with a `video` can set `video_poster`.
- Add `math: true` to a post's front matter to load MathJax.
- Colours live as CSS custom properties in `_sass/minima/_tokens.scss` (light + dark). Use `--accent-ink`, not `--accent`, for text and icons.
- Small enhancements (image viewer, Writings filter) are in `assets/js/site.js`; the site works without it.
- Search engines: `sitemap.xml` and `robots.txt` are generated from templates. Set `sitemap: false` in front matter to leave a page or post out of the sitemap (this does not hide it from search engines).
- Give each page and post a unique `description` of about 160 characters or fewer. Post descriptions also appear as summaries on Writings.
- Pages with `profile: true` include structured data from `_data/person.yml`. Update that file when the resume changes, and list only facts and profile links that are visible on the site.
