# lwadev

[Open the portfolio](https://lwadev.github.io/) · [Upload project folders](https://github.com/lwadev/lwadev.github.io/upload/main/work)

## Publish a new website

1. Put the **public output** of a static site in a new folder. Use a unique name with letters, numbers, hyphens or underscores, such as `photo-journal`. Put `index.html` directly inside the folder. For a framework project, build first and use relative asset paths.
2. Give the page a `<title>` and a `<meta name="description" content="...">`. Add an optional `cover.png` next to the HTML file. A wide image around 1200 × 620 works well.
3. In [work](https://github.com/lwadev/lwadev.github.io/tree/main/work), choose **Add file → Upload files**. Drag the entire new folder into GitHub. Commit to main.
4. After Pages finishes publishing, the homepage lists the project automatically. For the example above, the URL is `https://lwadev.github.io/work/photo-journal/`.

All files here are public and share the same website origin. Only upload trusted, publishable files. Keep secrets, environment files, accounts, private data and backend code out of this repository.

## Link an existing site

Edit [links.json](https://github.com/lwadev/lwadev.github.io/edit/main/links.json) to add an HTTPS site already hosted elsewhere. Keep the JSON array and separate entries with commas. The cover is optional.

```json
[
  {
    "title": "Project title",
    "description": "A brief description of the project.",
    "url": "https://example.org/",
    "cover": "https://example.org/cover.png"
  }
]
```

## Site structure

GitHub Pages processes `catalog.json` with Jekyll. The generated list points at plain static HTML files without YAML front matter. `projects.js` adds these and any links above the two built-in browser demos. To retire either demo, remove its card in `index.html` and its folder in `work/`. Edit the top-level HTML to change the display name or contact email.
