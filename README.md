# Math Camp Austria — website

A static rebuild of <https://math.growtrails.com/> (formerly WordPress + Elementor).
All content is plain text (Markdown and YAML). It is built by [Hugo](https://gohugo.io), which is one program with no plugins or `node_modules`.

```bash
hugo server          # live preview at http://localhost:1313 (reloads on save)
hugo --gc --minify   # build the site into ./public — upload that folder
```

Install Hugo **extended**, version ≥ 0.146 (`hugo version` shows it). It is available on Windows, macOS and Linux, as a download or through a package manager.

---

## 1. Where to edit what

| I want to change…                               | Edit                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| Dates, fee, venue, e-mail, deadline             | `data/camp.yaml`                                                          |
| Open/close applications (button, notice, links) | `data/camp.yaml` → `status:` and `cta:`                                   |
| Team members, photo shape, card corners         | `data/team.yaml` + photo in `assets/images/team/`                         |
| FAQ                                             | `data/faq.yaml`                                                           |
| Partner / sponsor logos                         | `data/partners.yaml` + logo in `assets/images/partners/`                  |
| Text of a home page section                     | `content/blocks/<section>.md`                                             |
| Order of sections on a page                     | the `blocks:` list at the top of that page (`content/_index.md` for home) |
| Impressum / Privacy policy                      | `content/impressum.md`, `content/privacy-policy.md`                       |
| Past camp pages / photos                        | `content/archive/<year>/index.md` + images in its `photos/` folder        |
| Menu (top) and footer links                     | `hugo.toml` → `[menus]`                                                   |
| Colours and fonts                               | `assets/css/palette.css`                                                  |

### No duplication: camp facts live in one place
`data/camp.yaml` holds every fact that changes from year to year. Text never repeats these facts. It pulls them in with the `camp` shortcode, which works in Markdown files and in YAML text alike:

```markdown
Math camp will take place **{{< camp dates >}}** in {{< camp venue >}}.   → 21–25 March 2027 in Seminarzentrum Raach
Deadline: {{< camp deadline >}}                                            → 15 December 2026
Arrival: {{< camp start "Monday, January 2" >}}                            → Sunday, March 21
Fee {{< camp fee >}}, ages {{< camp ages >}}, contact {{< camp email >}}  (e-mail becomes a link)
```

Date formats are written with the example date *Monday, 2 January 2006*: `"2 Jan"` prints `21 Mar`. A misspelt key stops the build with a clear error, so the site never shows a wrong value without warning.

### Application status ("templates" for open / closed)
In `data/camp.yaml`:

```yaml
status: open        # or: interest
cta:
  open:     { button: Apply now,      url: …, notice: "Applications are now open. Deadline is {{< camp deadline >}}." }
  interest: { button: Keep me posted, url: …, notice: "Applications are currently closed. …" }
```

Changing `status` switches the header button, the hero button and notice, and the "Apply now" strip, all at once. The button text and URL are each defined only once. For text that should only appear in one state:

```markdown
{{< when open >}}Spaces are limited—apply now!{{< /when >}}
```

A whole block can also be limited to one state with `show_when: [interest]` in its front matter. `content/blocks/interest.md` is an example; add `- interest` to a page's `blocks:` list to use it.
**TODO:** put the real interest-form link into `cta.interest.url`.

### Blocks (modular sections)
Every section is a small file in `content/blocks/`. A page lists the blocks it wants, in order:

```yaml
blocks: [hero, features, video, what-is, …, team, faq, partners]
```

The same block can be used on any page, and `content` stands for the page's own text. Inside running text you can embed `{{< block faq >}}`, or a single team member with `{{< person josef >}}`.

Available block templates are `hero`, `features`, `video`, `text`, `text-image` (image or map), `cta`, `gallery`, `team`, `faq`, `logos`, `archive-list` and `contact`. The comment at the top of `layouts/_partials/blocks/<name>.html` lists each one's options. A block's `background:` takes a colour name, e.g. `sun`, `sun-pale`, `mist`, `cloud`, `blush`, `ice-blue`, `pink` or `navy`.

### Pages / archive
- A new page is `content/<name>.md` (plain text), or a page with `blocks:`. To show it in the menu, add it to `hugo.toml`.
- A new past camp is a folder `content/archive/2026/` holding an `index.md` (copy one from 2025) and a `photos/` folder. Drop photos straight from the camera into that folder. The page and the card on *Past camps* appear by themselves.
- `cover: photos/<file>.jpg` in a past camp's `index.md` sets its title picture, shown at the top of the page and on its *Past camps* card. Name photos `YYYY-MM-DD_HHMM_what.jpg` so the gallery is in chronological order.
- Each past camp's `index.md` has a `camp:` section that uses the same names as `data/camp.yaml` (`start`, `end`, `venue`, `place`, `fee`, `ages`), plus `students`. It also has a `team:` list of ids from `data/team.yaml`. These feed the fact card and *The team* section on that page. Facts left empty are simply not shown. Former organizers stay in `team.yaml` with `hidden: true`: they don't appear in the main team list, but past-camp pages can still show them. **When a camp is over:** copy its facts from `data/camp.yaml` into a new archive page, then update `camp.yaml` for the next one.
- The home page "Impressions" grid lists photos from the archive by path (`content/blocks/impressions.md`), so photos are never stored twice.

### Images & thumbnails
Upload originals at any size. At build time Hugo makes resized **WebP** versions in several widths (`srcset`), so phones download small files. It also removes EXIF data such as GPS position and camera, and lazy-loads anything below the fold. Originals of archive photos are **not** published. The lightbox shows a 1600 px version.
Compression quality rises with size: thumbnails up to 400 px use q72, medium images q80, and large ones q86. Team photos always use q92 (faces show artefacts quickly; pass "quality" to img.html to override elsewhere). Each template tells the browser how wide an image is displayed (the `sizes` setting in its `img.html` call), so the browser can choose a file that is big enough, including on high-resolution phone screens. Images can't get sharper than their originals: use photos at least about 1600 px wide for the large text+image sections. Teresa's and Daniel's team photos are only 200 px, so replace them when you can.
Processed images are cached in `resources/_gen/`. Commit that folder: a full build then takes under a second instead of about 30 s.

---

## Preview (unlisted)

`.github/workflows/preview.yml` builds the site on every push to `main` and publishes it to GitHub Pages. To start a build by hand, use the *Actions* tab. The build uses `--environment preview` (`config/preview/hugo.toml`), which asks search engines not to index anything: every page gets a `noindex` tag and `robots.txt` blocks all crawlers.

"Unlisted" is not private: anyone with the link can open the site, and links get forwarded. Treat the preview like the public site.

To test a preview build locally:

```bash
hugo server --environment preview
```

## 2. Colours: choices

Every colour is a **named** CSS variable in `assets/css/palette.css`, in three layers:

1. **Brand colours** from *Brand identity v4.pdf*: `--pink #C94470`, `--yellow #FECA0C`, `--grey`, the accents (`--blue`, `--turquoise`, `--green`, `--purple`, `--plum`) and the working shades (`--deep-pink #9E2F57`, `--deep-teal`, `--night-navy`, `--charcoal`, `--ice-blue`, `--blush`).
2. **Site colours.** These are tints the current website uses that the brand sheet doesn't list. I kept them so the site looks the same: `--sun #EED251` (the soft yellow), `--sun-pale #F8E48A`, `--mist #F2F2F2` and `--cloud #E8E8E8`.
3. **Roles** such as `--link`, `--accent`, `--header-bg` and `--bg-sun`. CSS uses only these, never raw hex values.

How each current colour was mapped:

| Current site                 | Now                              | Why |
|------------------------------|----------------------------------|-----|
| Button pink `#C94077`        | brand `--pink #C94470`           | Practically identical, so use the official value. |
| Link colour `#932A54`        | brand `--deep-pink #9E2F57`      | Nearly the same. It is the brand's "working shade" meant for small text: 7:1 on white, 4.7:1 on the yellow, so it passes WCAG AA everywhere. |
| Yellow `#EED251`, `#F8E48A`  | kept as `--sun`, `--sun-pale`    | The brand yellow `#FECA0C` is much more saturated and orange. Switching would visibly change the site, which you asked to avoid. To adopt it, change one line: `--bg-sun: var(--yellow);`. |
| Greys `#F2F2F2`, `#E7E7E7`, `#EAEAEA` | `--mist`, `--cloud`     | The two near-identical header and team greys are merged into one. |

The brand's contrast rule is respected: black text on yellow and grey, and white only on pink or navy. Brand accents (blue, green, purple…) are defined but unused, ready for new blocks such as `background: ice-blue` or `navy`.

**Fonts** are the current site's (Rubik, Montserrat, Roboto, Urbanist, Karla), **self-hosted** in `static/fonts/`. **Suggestion:** five families is a lot. The brand prescribes *Lilita One* (headlines) + *Montserrat* (body) + *Gloria Hallelujah* (accents). Switching is a few lines in `palette.css` plus adding the font files, and it would make the site lighter.

---

## 3. Privacy / cookies (EU)

The site is designed to need **no cookie banner**:

- No cookies, no analytics, no tracking.
- Fonts are served from our own server. Loading Google Fonts from Google has led to fines in Austria and Germany.
- The **YouTube video** and the **Google Map** load only after the visitor clicks. Until then nothing is requested from Google, not even the video thumbnail, which is downloaded once at build time and served locally. Next to the button, a note says that clicking loads content from YouTube or Google. The video uses `youtube-nocookie.com`.
- The application form (Google Forms) is a normal link. Visitors leave the site knowingly.

⚠️ I rewrote **section 5 of the privacy policy** ("Do we use cookies…") to describe this setup. The old text referred to a Cookie Notice that doesn't exist. **Please check it, or have it checked.** The rest of the policy is unchanged apart from formatting.

---

## 4. Hosting options

The output is a folder of plain files (`public/`, about 4.5 MB), so any web host works. The main choices:

| Option | Where | Cost | Notes |
|---|---|---|---|
| **Current host ("wedo")** | If this is WEDOS: Czech Republic (EU) | already paid | Keep the domain and hosting, and upload `public/` by (S)FTP, by hand or from a CI job. No server-side code needed, so the cheapest plan is enough. |
| **Codeberg Pages** | Germany (non-profit) | free | Git-based, EU, no tracking. Fewer comforts (no preview deploys). |
| **statichost.eu** | Sweden | free tier / small fee | EU company built for static sites. Builds Hugo from Git and supports custom domains. |
| **Bunny.net Storage + CDN** | Slovenia (EU) | ~1 €/month | Fast EU CDN, deploy by FTP/API. |
| **GitHub Pages / GitLab Pages** | US companies | free | Excellent tooling and free CI. Visitor IPs are processed by a US company (allowed under the EU–US Data Privacy Framework, but some EU organisations avoid it). |
| **Netlify / Cloudflare Pages / Vercel** | US companies | free tier | Best developer experience: preview link per change and built-in forms. Same US-processor caveat. |

**Recommendation:** keep the source in a Git repository (GitHub, GitLab or Codeberg) so every change is tracked and reversible. A CI job then builds with Hugo and deploys:
- to the current host by FTP, the simplest change since DNS stays the same, or
- to an EU static host like statichost.eu or Codeberg Pages, and drop the PHP hosting altogether.

Keep a WordPress export and a backup before you switch it off. The paths `/impressum/` and `/privacy-policy/` stay the same. Old `/wp-content/uploads/…` image links from elsewhere will stop working.

---

## 5. Other good practices — for you to decide

1. **Editing without a terminal.** People can edit the YAML/Markdown directly in the GitHub or Codeberg web editor, and CI rebuilds the site. For form-based editing, a Git-based CMS such as [Pages CMS](https://pagescms.org) or [Decap CMS](https://decapcms.org) can sit on top without changing anything here.
2. **Photo consent.** The archive shows minors. Make sure you have (parental) consent for publishing photos, and consider a short note on the archive pages.
3. **Forms.** Google Forms stores applicants' data in the US. EU alternatives: [Tally](https://tally.so) (Belgium), Nextcloud Forms, LimeSurvey, Framaforms. For the "keep me posted" list, a newsletter tool such as Brevo (France) or a simple form is better than collecting e-mails by hand.
4. **Analytics, if wanted.** A cookieless tool keeps the site banner-free: GoatCounter (free for non-profits), Plausible (EU) or self-hosted Umami.
5. **German version.** Hugo has built-in multilingual support (`content/de/…`), and most visitors are Austrian.
6. **Automatic status.** The site is static, so `status` is switched by hand. With a daily scheduled CI build it could switch itself from `open` to `interest` once the deadline passes (a few lines in the CTA partial).
7. **Map.** Replace the click-to-load Google Map with a static map image (e.g. an OpenStreetMap screenshot linking to OSM). It needs no consent at all and is lighter.
8. **Alt text.** Add short descriptions for the main photos (`image_alt:` in a block) for screen readers and SEO.
9. **Fonts.** Reduce to the brand fonts (see section 2).
10. **Security headers & HTTPS.** Set on the host (HSTS, `Content-Security-Policy` with no third-party sources except the two click-to-load embeds).

---

## 6. Differences from the WordPress site (on purpose)

- Dates are written in one format everywhere ("15 December 2026", "21–25 March 2027"). The old site mixed "December 15, 2026" and "15 December, 2026".
- There is a small top menu (Home, Past camps), and on mobile a hamburger menu that contains the Apply button.
- On mobile, the three feature columns now keep each heading with its own text. The old site stacked all headings first.
- Video and map load on click (see section 3).
- The "Impressions" text links to the new *Past camps* pages.
- Partner names (used as image alt text) were guessed from the logos. Please check them in `data/partners.yaml`, and add `url:` links if wanted.
- The favicon is the Grow Trails icon as before. Replace `assets/images/favicon.png` with the brand mark when available.
- `pictures/` (source photos and bios) is no longer used. Team photos now live in `assets/images/team/`.

## 7. Project layout

```
hugo.toml                  site settings, menus
data/                      camp.yaml (facts & status), team.yaml, faq.yaml, partners.yaml
content/
  _index.md                home page (list of blocks)
  blocks/*.md              reusable sections
  archive/<year>/          past camp pages + photos/
  impressum.md, privacy-policy.md
assets/
  css/palette.css          ← colours & fonts (named)
  css/main.css             layout
  js/site.js               menu, click-to-load embeds, lightbox (~70 lines, optional)
  images/                  hero, home, team, partner images (originals)
layouts/                   HTML templates (rarely touched)
  _partials/blocks/*.html  one template per block type
  _shortcodes/             camp, when, apply-button, apply-notice, person, block
static/fonts/              self-hosted web fonts
```
