# DocuMind AI — Shared Project Definition

DocuMind AI is a four-person university project: a static website concept for a private RAG knowledge assistant.

**Tagline:** "Your internal knowledge, instantly and 100% private."

The proposed product helps SMEs, law firms, clinics, and HR teams find information in internal documents. Answers are intended to cite the source document, page, and paragraph. RAG can reduce unsupported answers, but the team must not present the concept as a guarantee of zero errors or verified production compliance.

## Team Roles and Ownership

| Member | Role | Assigned responsibilities | Main areas |
| --- | --- | --- | --- |
| Person 1 | CEO + CFO | Product vision, business model, pricing, partners, and final coordination. | Home page, partners, pricing, business section of this README. |
| Person 2 | CTO | Static-site architecture, GitHub Pages paths, JavaScript, 404 page, and link checks. | `404.html`, `js/`, GitHub Pages setup, technical section of this README. |
| Person 3 — Dan Swah Kilumu | CPO + COO | RAG product definition, use cases, internal workflows, GDPR/Terms FAQ, and QA. | `public/product.html`, `public/faq.html`, product dossier in `docs/`, operational criteria below. |
| Person 4 — Pablo Cornejo Garrido | Lead Designer (UX/UI) + CMO | Visual identity, design system, brand voice, mockups, and blog content. | `css/`, `public/assets/images/`, about/team/blog pages, design section of this README. |

Each member also owns an individual profile in `public/memberX.html`, with at least two real photos, a CV PDF in `public/assets/docs/`, and social links. This README records the shared project roles; the sections below are the Person 3 and Person 4 contributions, not the complete DDD for all four members.

## Operational Criteria & Product Workflows (CPO/COO)

**Owner: Dan Swah Kilumu, Person 3.** This section covers product operations and QA only; it does not replace the business, technical, or design sections owned by the other team members.

### Customer workflow

1. The customer creates a workspace and chooses a plan.
2. The workspace owner selects authorized users and approved documents. For this academic demo, use fictional or non-sensitive files only.
3. The customer uploads PDF, DOC/DOCX, or XLS/XLSX files. The system should report unsupported files and processing errors.
4. An authorized user asks a question. DocuMind AI retrieves relevant document passages and prepares an answer from that evidence.
5. The user checks the cited document, page, and paragraph, then reports missing or inaccurate evidence.

### Use cases and acceptance checks

| Use case | What must work |
| --- | --- |
| SME policies | Answers cite the relevant internal process or policy; unsupported questions are not shown as verified facts. |
| Legal documents | Clause summaries cite the exact document, page, and paragraph for lawyer review. |
| Clinic administration | Policy answers cite their sources and are not presented as medical advice. |
| HR questions | Answers about leave or benefits link to an approved policy and are visible only to authorized users. |

### Release checklist

Person 3 coordinates these product checks before release:

- [ ] Internal page, CSS, JS, image, and document links use relative paths that work on GitHub Pages under a repository subpath.
- [ ] PDF, DOC/DOCX, and XLS/XLSX are listed consistently; upload errors are clear.
- [ ] Each of the three simulator questions returns its intended fictional answer and a document/page/paragraph citation.
- [ ] FAQ buttons work with Tab, Enter, and Space; `aria-expanded` matches whether the answer panel is hidden.
- [ ] The profile link `public/team/miembro3.html` opens or downloads `docs/cv_dan_swah.pdf`.
- [ ] GDPR, hosting, retention, deletion, and subprocessor wording is reviewed and does not promise unverified compliance.
- [ ] Plan details match Person 1's approved values: Starter EUR 0/month (50 documents, 3 users, 500 requests/month); Pro EUR 49/month or EUR 39/month billed annually (1,000 documents, 15 users, unlimited requests); Enterprise custom (unlimited, on-premise/private cloud, SSO, dedicated API).
- [ ] Pages work on mobile, have a clear heading structure, visible keyboard focus, and descriptive image text.

## Person 3 — GitHub Push History

The following commits were pushed by Dan Swah Kilumu to `origin/master`, according to his terminal output. This is Person 3's contribution history, not the complete history of the four-person team.

| Commit | Message | Contribution |
| --- | --- | --- |
| `29c11f5` | Add product, FAQ, and team page templates | Created the three HTML templates. |
| `47d3638` | Complete team member profile | Completed Dan's team profile. |
| `b3656f9` | Complete product page | Added the product page content. |
| `9e0880e` | Add accessible FAQ page | Added the FAQ content and accordion controls. |

The reported pushes reached `HEAD -> master`; the local `master` branch tracks `origin/master`.

### Git note: untracked files

"Nothing added to commit but untracked files present" means Git sees new files, but they have not been staged for a commit yet. It is not a push error. Add the files, commit them, then push:

```bash
git add README.md docs/DocuMind_Product_Dossier.md docs/DocuMind_Product_Dossier.pdf
git commit -m "Add product dossier and Person 3 operational criteria"
git push -u origin HEAD
```

---

## Design System & Brand (Lead Designer / CMO)

**Owner: Pablo Cornejo Garrido, Person 4.** This section documents the visual system used across the site, the content pages I wrote, and the design QA checklist. It does not replace the business, technical or product sections.

### Visual reference

The design system is inspired by **Stripe** and **Linear** — two product sites widely used as references for enterprise B2B UX. Both share: a neutral background, a single strong accent, high contrast between surface and text, Inter as the display typeface, and generous spacing. This fits what DocuMind AI promises (privacy, trust, legal use cases) better than a neon-futuristic style would.

### Palette

The palette is a subset of the Tailwind CSS scales (Slate + Indigo). All colors are declared as CSS custom properties in `css/base.css`.

| Role | Token | Hex | Where it is used |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `#1e293b` | Header background, footer, body of dark surfaces. |
| Accent | `--color-accent` | `#4f46e5` | Buttons, links, active nav item, highlighted citations. |
| Accent soft | `--color-accent-soft` | `#eef2ff` | Eyebrow pills, source-card background, FAQ toggle idle state. |
| Text | `--color-text` | `#0f172a` | Default text on white surfaces. |
| Text muted | `--color-text-muted` | `#475569` | Secondary text, card descriptions. |
| Border | `--color-border` | `#e2e8f0` | Cards, inputs, dividers. |
| Focus | `--color-focus` | `#f59e0b` | Visible focus outline for accessibility (all interactive elements). |

### Typography

- **Family:** Inter (self-hosted via Google Fonts, weights 400 / 500 / 600 / 700 / 800).
- **Scale:** 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 / 48 px, declared as `--fs-xs` through `--fs-5xl`.
- **Line heights:** 1.15 for headings, 1.6 for body text.
- **Letter spacing:** tight headings (`-0.02em`) and wide eyebrows (`+0.08em`).

### Spacing, radius, shadow

- Spacing is a 4 px scale (`--space-1` = 4 px, …, `--space-20` = 80 px). Use tokens; no magic numbers.
- Radius: 6 px small (buttons), 8 px medium (fields, cards), 12 px large (featured cards).
- Shadow: three steps (`sm`, `md`, `lg`), all with a cool slate tint rather than pure black.

### File structure

```
css/
  base.css         Design tokens, reset, typography, buttons.
  style.css        Entry point — @imports base and components.
                   Layout (header, nav, hero, footer), home sections.
  components.css   FAQ accordion, RAG demo chat, use-case grid,
                   workflow steps, source-card, pricing cards, toast.
  partners.css     Partners page overrides (loaded only there).
```

Every page in the site links `css/style.css` and inherits the full system through the imports. `partners.html` additionally links `css/partners.css`.

### Components added in Push 4

- **FAQ accordion** — `.faq-item` + `.faq-question`. Uses `aria-expanded` and a `+ / −` toggle.
- **RAG demo chat** — `.demo-chat` with chip-style question buttons and a highlighted answer that always ends with a `.source-card`.
- **Pricing cards** — `.price-card`, with `.popular` adding a "Most popular" badge and a scale-up.
- **Workflow steps** — numbered `.workflow-steps` using a CSS `counter-reset` so steps auto-number.
- **Source citation** — `.source-card` with the file name / page / paragraph in `source-citation`, always shown in monospace.
- **Toast** — fixed bottom-right notification used by the contact form and the newsletter signup mock.

### Brand assets

- **Logo** (`public/assets/images/logo.svg`) — rounded square in the Indigo→Slate gradient with a document outline and three "mind" dots.
- **Hero illustration** (`public/assets/images/hero-illustration.svg`) — central document with a highlighted retrieved chunk and a `p. 14` citation badge, connected to four satellite documents. This visualises the RAG concept in one picture.

### Design QA checklist

Before release:

- [ ] Every page links `css/style.css` with a path that works on GitHub Pages under the repo subpath.
- [ ] Headings follow a sensible hierarchy (one `<h1>` per page, then `<h2>` / `<h3>`).
- [ ] All interactive elements show a visible focus ring (amber).
- [ ] Body text has a contrast ratio ≥ 4.5:1 on its background. Muted text is only used for supporting copy, never for links or form labels.
- [ ] Every image tag has meaningful `alt` text (and `loading="lazy"` for below-the-fold images).
- [ ] The site is usable at 360 px wide (phone) and at 1280 px+ (desktop).
- [ ] No inline styles that override a design token value (the token system should always win).
- [ ] No hard-coded colors or font sizes in new HTML — always the CSS variables.

## Person 4 — GitHub Push History

| Commit (message) | Contribution |
| --- | --- |
| Set up base CSS structure | Design tokens, reset, typography, buttons, layout. |
| Add about, team and blog pages | `about.html`, `team.html`, `blog.html`. |
| Add Pablo profile page, update team links | Personal `member4.html`, photos, CV, fixed team links. |
| Add advanced components, logo and hero illustration | `components.css`, `partners.css` upgrade, logo and hero SVGs. |
| Design system notes in README | This section. |
