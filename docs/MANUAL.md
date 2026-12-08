# User manual

How to edit this site or reuse its structure. The site has two pages:

- `/`: the resume (About, Experience, Skills, Education, Recognition).
- `/photography/`: the photography annex.

It is built with React and Vite, with plain CSS and no UI libraries.

## 1. Requirements

- [Node.js](https://nodejs.org) 20 or later (includes `npm`).
- Git, if you are going to clone the repository.

## 2. Install and run

```bash
git clone https://github.com/JorgeSaurio/sitio-jorgesaurio.git
cd sitio-jorgesaurio
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`). Changes appear as soon as you save, without reloading.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Builds the final site into `dist/` |
| `npm run preview` | Serves `dist/` so you can check it before publishing |

## 3. Structure

```
index.html                  Resume page (entry point)
photography/index.html      Photography page (entry point)
public/                     Files copied as is (favicon, photos)
  photos/                   Photos go here
src/
  data.js                   ALL of the site's content
  styles.css                All styles
  App.jsx                   Resume page
  PhotographyPage.jsx       Photography page
  main.jsx, photography.jsx Start each page
  mount.jsx                 Loads shared fonts and styles
  components/
    Layout.jsx              Header + content + footer (shared)
    Header.jsx              Name, contact details and menu
    Section.jsx             Block with a heading
    ExperienceList.jsx      Work experience list
    DetailList.jsx          Simple list (education, recognition)
    Gallery.jsx             Photo grid
vite.config.js              Declares the two pages
```

General rule: **to change text, edit only `src/data.js`**. Components hold no content.

## 4. Editing content

Everything is in `src/data.js`, grouped by block. Text goes between single quotes `'...'`. If a text contains an apostrophe, use the typographic apostrophe `’` or switch the quotes to backticks.

### Profile (header and About)

```js
export const profile = {
  name: 'Jorge Soto Retamal',
  role: 'Computer engineering student · Python developer, data and BI',
  location: 'Santiago, Chile',
  summary: ['First About paragraph.', 'Second paragraph.'],
}
```

`summary` takes as many paragraphs as you want.

### Contact

```js
export const contact = {
  email: 'email@example.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/username' },
    { label: 'GitHub', url: 'https://github.com/username' },
  ],
}
```

To add another link, add a `{ label, url }` object to `links`.

### Experience

Each job has `role`, `org` and `period`. It can then take **one** of these two forms:

```js
// a) Bullet points directly
{
  role: 'Job title',
  org: 'Company',
  period: '2022 to 2024',
  points: ['Achievement one.', 'Achievement two.'],
},

// b) Several projects within the same job
{
  role: 'Job title',
  org: 'Company',
  period: '2023 to present',
  projects: [
    { name: 'Project', period: '2023 to 2024', points: ['Achievement.'] },
  ],
},
```

The order in the list is the order on screen (most recent first).

### Skills

```js
{ group: 'Languages', items: 'Python, Java, SQL' },
```

### Education and recognition

```js
{
  title: 'Degree or award',
  org: 'Institution',      // optional
  period: '2025',          // optional
  detail: 'One line of detail.',
},
```

### Languages

```js
export const languages = 'Spanish: native · English: intermediate'
```

## 5. Adding photos

1. Copy the images into `public/photos/` (for example `public/photos/valparaiso.jpg`).
2. In `src/data.js`, edit the `photos` list:

```js
export const photos = [
  {
    src: 'photos/valparaiso.jpg',     // no leading slash
    alt: 'Hills of Valparaíso at sunset',
    caption: 'Valparaíso, 2025',      // optional; empty = no caption
    width: 1600,                      // real size in pixels
    height: 2000,
  },
]
```

- An entry with `src: null` shows an empty frame. Delete it if you don't need it.
- `alt` describes the photo for screen readers. Don't leave it empty for real photos.
- `width` and `height` keep the page from jumping while it loads. On Windows you can find them under the file's *Properties > Details*.
- The grid crops every photo to a 4:5 ratio. To change it, edit `aspect-ratio` in `.gallery__item img` inside `src/styles.css`.
- Recommended: export at about 1600 px on the long side, as JPG or WebP, under 500 KB each.

Photos load only when the visitor scrolls to them (`loading="lazy"`).

## 6. Adding, removing or reordering resume blocks

The blocks live in `src/App.jsx`. Each one is a `<Section>`:

```jsx
<Section id="awards" title="Awards">
  <DetailList items={awards} />
</Section>
```

To add a block:

1. Create the data in `src/data.js`: `export const awards = [ ... ]`.
2. Import it at the top of `App.jsx`: `import { ..., awards } from './data.js'`.
3. Add the `<Section>` where you want it to appear.
4. Add the menu link in `navGroups`, inside `App.jsx`: `{ href: '#awards', label: 'Awards' }`. The `href` must be `#` followed by the Section's `id`.

To remove a block, delete its `<Section>` and its link in `navGroups`. To reorder them, move the `<Section>` elements and the links.

`DetailList` works for any list of `{ title, org, period, detail }`. If a block needs a different shape, create a new component in `src/components/` following the style of the existing ones.

## 7. Adding a new page

Example: a `/talks/` page.

1. Copy `photography/index.html` to `talks/index.html` and change the `<title>`, the `description` and the script to `/src/talks.jsx`.
2. Create `src/talks.jsx`:

   ```js
   import { mount } from './mount.jsx'
   import TalksPage from './TalksPage.jsx'

   mount(TalksPage)
   ```

3. Create `src/TalksPage.jsx` by copying `PhotographyPage.jsx` and changing its content.
4. Register the page in `vite.config.js`, inside `input`:

   ```js
   talks: resolve(import.meta.dirname, 'talks/index.html'),
   ```

5. Link it from the menu in `App.jsx`: `` { href: `${import.meta.env.BASE_URL}talks/`, label: 'Talks' } ``.

## 8. Changing the look

Everything is in `src/styles.css`. Global values are at the top, in `:root`:

| Variable | Use |
| --- | --- |
| `--font-display` | Headings (Source Serif 4) |
| `--font-body` | Body text (Public Sans) |
| `--color-bg`, `--color-text` | Background and text |
| `--color-muted` | Secondary text (dates, labels) |
| `--color-line` | Divider lines |
| `--color-accent` | Links |
| `--space-1` to `--space-5` | Spacing scale |

There is a second `:root` block inside `@media (prefers-color-scheme: dark)` with the dark mode colors. If you change a color, change its dark version too.

To change fonts: install another one with `npm install @fontsource-variable/name`, change the `import` lines in `src/mount.jsx` and update the `--font-*` variables.

Principles the design follows, if you want to keep it consistent:

- A single accent color. No gradients, glow shadows or glass effects.
- Lists and rows instead of cards.
- Text in sentence case, no arrows on links and no marketing phrases.
- Text contrast of at least 4.5:1 (WCAG AA).
- Visible focus when navigating with the keyboard, and respect for `prefers-reduced-motion`.

## 9. Publishing

```bash
npm run build
```

Upload the contents of `dist/` to any static host. It needs no server or route configuration, because each page is a real HTML file.

- **Netlify / Vercel / Cloudflare Pages**: connect the repository, build command `npm run build`, output folder `dist`.
- **GitHub Pages at `username.github.io/repository/`**: the site lives in a subfolder. Add `base` to `vite.config.js`:

  ```js
  export default defineConfig({
    base: '/repository/',
    // ...
  })
  ```

  Internal links and photos use `import.meta.env.BASE_URL`, so they adjust automatically. If you add new internal links, use it as well.

## 10. Common problems

| Symptom | Likely cause |
| --- | --- |
| Blank screen or an error overlay | Syntax error in `data.js` (a missing comma or quote). Check the terminal running `npm run dev`. |
| A photo doesn't show | `src` has a leading slash (`/photos/...`) or the file name doesn't match (case included). |
| A menu link doesn't scroll to its block | The `href` doesn't match the `<Section>`'s `id`. |
| `npm run dev` says there is another Vite process | A server is already running. Use that one, stop it, or use another port: `npx vite --port 5174`. |
