# CLAUDE.md

My personal engineering portfolio, hosted on GitHub Pages. I'm a second-year mechanical engineering student applying for summer 2027 internships in Ireland.

## Rules

- Plain HTML and CSS only. No frameworks and no build step. The one exception is the self-hosted animation scripts below.
- Mobile first: base styles target phones, and `min-width` media queries add wider layouts.
- Images go in `/images`, resized to about 1600 px wide, with descriptive alt text.
- Remove location and other metadata from images before adding them. Original photos stay outside the repo.
- No trackers or external scripts. This also covers external fonts and embedded video players. Fonts are self-hosted in `/fonts`.
- The one exception is GoatCounter, a cookieless visit counter I chose on 2026-12-09 (site code `mykolamatsiuk`, dashboard at mykolamatsiuk.goatcounter.com). Its script is self-hosted in `js/vendor/goatcounter-count.js` (ISC licence, downloaded from gc.zgo.at, never loaded from there), and every page loads it with `async` and a `data-goatcounter` attribute. It sends only the page path, title, referrer and screen width, and the home page footer says so ("Anonymous analytics. No cookies."); the other pages have no such line, by my choice. Add no other analytics. To skip my own visits, open the site once with `#toggle-goatcounter` added to the address.
- Never invent numbers, dates or claims. Use only facts from files in `/content`.
- If a fact is missing, leave a visible TODO on the page instead of guessing.
- Everything in this repo is public, including `/content`. Do not add private details.

## Version 1 scope

- Home page with a short bio
- About page
- Projects index
- One page each for the Sentinel robot (finished), the 2 m glider (finished) and the 3 m glider (in progress)
- Added since: the topology-optimised drone frame (in progress), on the Projects page only; the home page keeps three project cards

Other projects come later.

## Structure

```
/
├── index.html
├── about.html
├── projects/
│   ├── index.html
│   ├── sentinel.html
│   ├── glider-2m.html
│   ├── glider-3m.html
│   └── drone-frame.html
├── css/style.css
├── fonts/                (self-hosted WOFF2, SIL Open Font License)
├── js/site.js
├── js/vendor/{gsap,ScrollTrigger,lenis}.min.js
├── js/model-viewer.js    (3D viewer, drone frame page only)
├── models/drone-frame.mesh
├── cv/Mykola-Matsiuk-CV.pdf  (my one-page CV; download buttons on the home hero, About page and every footer)
├── images/{profile,sentinel,glider-2m,glider-3m,drone-frame,backgrounds}/
├── content/{site,home,about,sentinel,glider-2m,glider-3m,drone-frame}.md
├── .nojekyll
├── CLAUDE.md
└── README.md
```

- Use relative links, so pages also work when opened locally.
- The header and footer are repeated in every page. When changing one, update all pages.
- The site header is solid and hides while scrolling down, returning as soon as the visitor scrolls up, reaches the top or tabs into it (top of `js/site.js`, also with reduced motion but without the slide). I want the header never to cover content.
- JavaScript is limited to motion (plus the GoatCounter counter above): GSAP 3.15.1 + ScrollTrigger and Lenis 1.3.28, self-hosted in `js/vendor/` (never loaded from a CDN), driven by `js/site.js`. Every page loads them with `defer` before `</body>`.
- Motion is progressive enhancement only: every page must stay fully readable with JavaScript off, and `js/site.js` does nothing when the visitor prefers reduced motion. Keep animations subtle (short fades and slides); no scroll-jacking or pinned sections.
- Interactive 3D model (`.model-viewer` on `projects/drone-frame.html`): `js/model-viewer.js` (vanilla WebGL, no libraries, loaded only on that page) draws `models/drone-frame.mesh`, a mesh converted from the binary STL I export from Fusion (Save as Mesh, refinement Medium; 220,000 triangles, normals precomputed with a 35° crease angle; the STL itself stays outside the repo). Drag rotates; the wheel and pinch zoom only after the viewer is clicked or tapped, so the page is never scroll-jacked. Without JavaScript or WebGL the fallback image shows. This is the one interactive exception to "JavaScript is limited to motion".
- Exploded views (`#exploded-view` on `projects/sentinel.html`): one component for any number of robots (currently Sentinel and Scout). Each layer moves by `--dx` / `--dy` (fractions of the drawing's width / height), so parts can go up, down, left or right; each canvas reserves room with `--mt`, `--mb`, `--ml`, `--mr` and has `--ratio`. The robots are stacked, one after the other; I tried a side-by-side layout and prefer stacked.
- The exploded views are scroll-linked but not pinned: the page keeps scrolling normally and the parts separate as the drawing moves into view, finishing when it reaches the middle of the window. I tried a pinned (sticky) version and rejected it because the page felt like it stopped. `js/explode.js` (vanilla JS, no libraries, loaded only on that page together with `css/explode.css`) reads scroll position, eases the motion each frame, and sizes the drawing from the real window so the fully exploded robot always fits. Without JavaScript or with reduced motion it is a static exploded drawing with all labels visible.
- Exploded-view source files: raw SolidWorks PNGs go in `content/sentinel-explode/<robot>/` (ignored by git, only `parts.md` is tracked); the prepared layers are WebP files in `images/sentinel/explode/` (Sentinel) and `images/sentinel/explode-small/` (Scout), all cropped to one shared box and drawn back to front in the order measured against the assembled render.

## Visual direction

Engineering report meets drawing sheet: clean and technical, not generic.

- Warm palette sampled from my portrait (`images/profile/mykola-matsiuk.jpg`): cream paper background (`--bg`, from the shirt), warm sand panels and footer (`--tint`), espresso text (`--text`), hair-brown secondary text (`--muted`), skin-tone lines (`--line`) and one copper accent (`--accent`, from the warm lights) for links and buttons. All colours are tokens in `:root` in `css/style.css`; keep every text colour at WCAG AA (the token comments list the ratios).
- Theme browser surfaces from the palette too: text selection, caret, scrollbar and accent colour.
- Rounded corners (12–20px) and pill-shaped buttons.
- Dark photo bands, after the engineer portfolios on sitebuilderreport.com/inspiration/engineer-portfolios: the home hero (full width, name in cream over a darkened photo, round portrait), the home Projects band, and the footer on every page. Dark-band tokens are `--dark`, `--on-dark`, `--muted-on-dark`, `--line-on-dark` and `--accent-bright`; add the `on-dark` class for light-on-dark buttons.
- Background pictures come only from my own photos, turned into warm duotones in `images/backgrounds/` and darkened with a solid overlay (no gradients). Never stock images.
- The home hero has an engineering drawing of a wing section (inline SVG, class `draw`). It is decoration only: never label it with a specific airfoil or numbers that could be read as a project spec.
- Motion: one focal moment on the home page, the wing section drawing itself while the name rises letter by letter. Every page shares the same motion language:
  - Page titles (`.hero h1`, `.page-head h1`) rise letter by letter; section headings and the footer call to action rise word by word out of a mask (`splitText()` in `js/site.js`; the plain text stays in `aria-label`; headings containing links are left alone).
  - Report-section dividers draw across from the left, then the section content rises; lists tick in item by item; title-block rows fill in one by one.
  - Photos are revealed with clip-path wipes: covers top to bottom, gallery photos bottom up, Projects-page photos sideways (alternating sides), portraits bottom up.
  - The About timeline line draws down with scroll; previous/next project links slide in from their own side.
  - Nav underline slides to the hovered link; buttons give press feedback and their arrows nudge; slow background parallax; photo zoom inside the frame on card hover (the card itself never moves).
- Design references for motion and components: motion.dev, animejs.com, kokonutui.com and 21st.dev, used for ideas only. Build every effect with the existing GSAP/CSS; do not add their libraries.
- Home page components: a ruled spec strip of labelled cells under the hero (`.spec-strip`) and a static tools strip (`.tools-list`). No auto-scrolling tickers or marquees.
- When CSS or JS changes, bump the `?v=` number on the `style.css` and `site.js` links in every page so browsers fetch the new files.
- I tried a bold chocolate/copper theme with square corners and rejected it: keep this warm, softer design.
- Scroll animations must never hide content by default: elements are hidden only at the moment they scroll into view (see `reveal()` in `js/site.js`).
- Home page project photos stay small (three cards with 16:9 thumbnails) so the projects don't dominate; the Projects page uses the larger alternating rows.
- Type: Archivo (`--display`) for headings, IBM Plex Sans (`--sans`) for body text, navigation and buttons, IBM Plex Mono (`--mono`) only for data: specs, dates, table labels, figure labels and meta lines. Never use monospace as decoration.
- Inner pages (About, Projects and each project) open with a dark photo header band (`.page-head`, one background per page via `.page-head--<name>`), followed by report-style sections (`.doc-section`): heading in a sticky left column, content on the right on desktop.
- Project pages: breadcrumb, title, one-line summary and the "title block" table (status, dates, role, key specs) in the header band, then the cover figure, numbered figures with captions, and previous/next project links (`.pager`) at the bottom.
- Galleries: figures go in `.gallery-row` pairs, each `<figure style="--r: W/H">` carrying the photo's aspect ratio, so both photos in a row share one height with no blank space. Show whole photos; never force them into fixed 4:3 or 16:9 frames.
- Education, experience and teams use timeline entries (`.entry`).
- Copy is first person, plain and specific. Rewording facts is fine; adding new facts is not.
- Status is written out as "Finished" or "In progress", never shown by colour alone.
- One column on phones, wider grids on larger screens.
- Photo-led and bold, after the reference portfolios katieheinemann.space, davisryan.tech and ramitkrishnan.com: a large-name hero with a photo, numbered section heads ("01 Projects"), project rows on the Projects page that alternate photo and text sides with big titles and "View project" buttons, numbered interest lists, and a warm sand footer with a contact call to action.
- Projects without photos show an empty drawing-sheet grid with a TODO, never a stock image.
- Photos of events: blur or crop out bystanders and anything identifying, such as number plates, before adding them.
- No gradients, heavy shadows, stock icons or skill percentage bars.
