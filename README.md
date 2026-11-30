# interpellat.com

Plain markdown files, built with Eleventy and published by GitHub Pages.

## Writing

- **Essay**: add `src/essays/YYYY-MM-DD-slug.md` with a `title` (and optional `description`). URL becomes `/essays/slug/`.
- **Note**: add `src/notes/YYYY-MM-DD-anything.md`. No title needed. It shows in full on the home page.
- **Drafts**: put `draft: true` in the front matter and it stays off the site.
- **Pages**: edit `src/now.md`, `reading.md`, `recommendations.md`, `projects.md`, `about.md`.
- **Images**: drop them in `src/media/` and link as `/media/file.jpg`.

Then commit and push. GitHub rebuilds and publishes it in a minute or two.

## Preview locally

    npm install
    npm start

Opens at http://localhost:8080.
