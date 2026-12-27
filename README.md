# Jhovan Ganelo — Web Designer Portfolio

A static, fully self-hosted one-page portfolio for Jhovan Ganelo, rebuilt from the supplied reference design as plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no package install, and no third-party requests at runtime.

## Open it

Open `index.html` in a modern browser (double-click works). The contact form and project previews run entirely in the browser.

If you prefer a local server, any static file server pointed at this folder works, for example:

```powershell
# From this folder, if Python is installed
python -m http.server 8080
# then open http://localhost:8080/
```

## Files

| Path | Purpose |
|---|---|
| `index.html` | The landing page: header and navigation, hero, about and stats, services, work, testimonials, contact, footer, and the project preview dialog. |
| `404.html` | Branded "page not found" page. `noindex, follow`; uses the same local stylesheet and fonts. |
| `assets/css/styles.css` | All styles: design tokens, mobile-first layout, breakpoints, dialog, form states, 404 page, reduced-motion overrides. |
| `assets/js/main.js` | Progressive enhancement: header state, mobile menu, scroll spy, project dialog, testimonial carousel, and contact form validation. Every section and link still works with JavaScript disabled. |
| `assets/fonts/` | Self-hosted WOFF2 fonts: Orbitron (display), Rajdhani (body, 400–700), Great Vibes (signature). Licence texts in `assets/fonts/licenses/`. |
| `assets/img/` | Local images: hero device, three project previews, three avatars, favicon, Apple touch icon, Open Graph share image. |
| `README.md` | This guide. |

## Pages and interactions

- **Header and navigation** — fixed header that gains a hairline and solid background once the page scrolls. On screens under 1024 px the links collapse into a menu button; the menu moves focus to the first link on open, traps Tab inside the header, closes on Escape (restoring focus to the button), on link click, and on outside click. The scroll spy highlights the current section and sets `aria-current="location"`.
- **Hero** — primary action "View my work" jumps to the project grid; "Let's talk" jumps to the contact section. With JavaScript enabled, the hero copy and device image fade in once on load (600 ms, the image 100 ms behind); nothing else animates on scroll.
- **Projects** — each project card is a button that opens a native `<dialog>` with the project image, title, and type. Escape, the close button, a backdrop click, or "Start a similar project" closes it and returns focus to the card that opened it. "View all projects" jumps to the three featured projects.
- **Testimonials** — scroll-snap swipe carousel on phones and tablets, three-column grid from 960 px up. The dot buttons switch the active card, and the viewport responds to Left/Right/Home/End keys. Nothing autoplays.
- **Contact form** — simulated entirely in the browser. Inline validation runs on submit, on blur after a field has content, and while typing in a field that already shows an error. Errors are announced in an error summary (`role="status"`) and focus moves to the first invalid field. A valid submit shows a success message that states the form is a demo and points to `ganelojhovan@gmail.com`; typed values are kept.
- **Back to top** — the footer link returns to `#home`; the brand and the 404 page's buttons return to the landing page.
- **404 page** — `404.html` reuses the brand, type, and colours, has no external calls, and links back to the homepage and the projects section.

## Demo content and placeholders

The identity, copy, stats, testimonials, and contact details are demo content based on the supplied reference. Replace or confirm them before any public launch. In particular:

- **Social links** (the four inline SVG icons beside the contact details) point to platform home pages (`linkedin.com`, `github.com`, `dribbble.com`, `behance.net`) as placeholders. Swap in real profile URLs in `index.html`.
- **Contact details** — `ganelojhovan@gmail.com`, `+63 912 345 6789`, and `Philippines`. The email was updated on request; the phone number and location come from the reference.
- **Stats and testimonials** — "20+", "10+", "2+", "100%", the three quotes, and the names and companies come from the reference and are not verified.
- **Social share image** — `og:image` uses a relative path (`assets/img/og-image.png`). Crawlers such as Facebook and LinkedIn expect an absolute URL; update `og:url` and `og:image` to the real domain when one exists.
- **404 asset paths** — `404.html` links to `assets/…` and `index.html` relatively, so it works when the host serves it from the site root. If the host serves 404s from nested paths, add a `<base href="/">` or make those paths root-relative.
- **Project previews** — the dialog shows the project image and type only. It is a preview, not a case-study page.

## Assets and licences

- **Fonts** — Orbitron, Rajdhani, and Great Vibes, all under the SIL Open Font License 1.1. Licence texts are in `assets/fonts/licenses/`. The `.woff2` files are self-hosted; no Google Fonts or other font CDN is contacted.
- **Brand icons** — WordPress, Elementor, HTML5, CSS3, Figma, LinkedIn, GitHub, Dribbble, and Behance glyphs come from Simple Icons (CC0 1.0). They are inline SVG paths, so nothing is fetched at runtime.
- **Interface icons** — hand-written line SVGs in the same 24-unit grid (1.6–1.8 stroke).
- **Photography** — `hero-device.jpg` and the three project preview images are cleaned crops of the supplied reference screenshot. The three testimonial avatars are free Unsplash portraits saved locally (Unsplash License; photographer credits were not recorded in this session). If the site is published, replace these with the real project screenshots and client-approved photos.
- **Logo** — the angular "JG" mark and wordmark are redrawn from the reference in inline SVG with the reference's blue and silver gradients.

## Accessibility

Targets WCAG 2.2 AA:

- One `h1`, one `h2` per section, `h3` for card titles; every section is labelled by its heading.
- Skip link to `#main`; landmark header, navigation, main, and footer; project preview as a native modal dialog with an accessible name.
- Visible `:focus-visible` outline on every control; focus never hidden under the header (`scroll-padding-top`); menu, dialog, and form errors manage focus explicitly.
- Touch targets are at least 44 × 44 px at phone widths; form inputs and body copy are at least 16 px.
- Text contrast: body and secondary text 10–18:1 on the navy surfaces; muted text at least 6.8:1; accent blue on surfaces at least 5.9:1; white on the primary button 5:1. Errors use text plus colour and an icon.
- The carousel can be swiped, tapped (dots), or driven from the keyboard, and never autoplays.
- `prefers-reduced-motion` disables smooth scrolling, transitions, the dialog animation, and the short hero load fade.
- Without JavaScript the mobile navigation stays visible as a wrapped link list and every section and link still works. The contact form has no backend, so without JavaScript it cannot send or validate; email and phone remain available beside it.

## Self-hosted and private

The page loads only files from this folder. A browser network capture during testing showed 12 requests, all local (`file:` in testing), and no external requests. Outbound links appear only on user action: the four placeholder social links (new tab, `rel="noopener noreferrer"`), `mailto:`, and `tel:`. The contact form does not transmit anything and stores nothing.

## Checks performed

Tested in Chrome 159 on Windows at 360, 390, 768, 1024, 1280, and 1440 px widths (desktop and mobile emulation), opening the pages from `file://`:

- No horizontal overflow (`scrollWidth === clientWidth`) at every tested width.
- Keyboard and pointer flows checked by script: mobile menu open/close, Tab wrap inside the header, Escape and outside click, focus return to the menu button, scroll spy, project dialog open/Escape/close/backdrop/focus return, carousel dots and arrow keys (phone and desktop), form empty submit, inline errors, success, and value retention.
- Hero load fade plays once; with `prefers-reduced-motion: reduce` the hero animation is `none` and the content is fully visible.
- `404.html` checked at 390 and 1440 px: no overflow, local assets only, links back to `index.html`.
- No console errors; all images and fonts load locally.
- DOM audit: no interactive target under 44 × 44 px, all inputs 16 px, every field labelled, no unlabeled buttons or links, no duplicate `id`s, no image without `alt`, no remote resource references.

Not run in this environment: Lighthouse (not bundled with the local browser tool), Safari/Firefox, and a real screen-reader pass. Re-check those before publishing.

## Design review credit

The first working version was audited with the **unslop** method by Damir Sokolovsky ([heydamir.design/unslop](https://heydamir.design/unslop)), licensed CC BY 4.0. The approved polish pass covered layout, spacing, visuals, and motion only: the hero lockup and device mask, a 4 px spacing rhythm, tighter desktop section gaps, the offending blue glow, and scroll reveals replaced by one short hero load fade. Icon, copy, typography, label, and signature suggestions were deliberately left out of scope. Where unslop's rules conflict with the reference brand (uppercase tracked display labels, the gradient logo mark, blue accent icons), the brand decision stands.

## Hosting notes

Nothing in hosting was changed by this project. The folder is static and can be published to any static host. No deployment or git commit was made from this workspace.
