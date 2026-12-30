## 1. Product Design

DocuMind AI is a Retrieval-Augmented Generation (RAG) enterprise assistant designed to answer questions over internal company documents such as contracts, HR policies, technical manuals, and PDFs with exact page and paragraph citations and GDPR-aligned privacy controls.

**Problem & User Need:** Organizations accumulate high-value knowledge across scattered files, making manual lookup slow and generic LLM chat tools risky due to hallucinations, missing provenance, and potential leakage of confidential data to external training pipelines.

**Value Proposition:** Verifiable citations, role-scoped retrieval, and clear deployment tiers.

**Translation into the Web Application:**

- `index.html` introduces the core promise and includes a citation-backed answer preview (`<aside>`).
- `public/product.html` presents the RAG architecture, pricing comparison, and an interactive client-side RAG simulator.
- `public/partners.html`, `public/team.html` (plus individual member pages), `public/blog.html`, `public/faq.html`, and `public/contact.html` complete the corporate narrative, governance transparency, and demo-request flow.

## 2. Role Assignment Criteria

The 4-person team structured ownership around complementary strengths, career interests, and balanced deliverable load across both the startup narrative and the static web application:

| Role | Core Focus | Assignment Rationale |
| --- | --- | --- |
| CEO & CFO | Strategy, business model, pricing tiers, partner alignment | Owns commercial positioning, unit-economics framing, and cross-page consistency. |
| CTO | RAG architecture, technical accuracy, repository standards | Leads stack decisions, semantic folder structure, and deployment verification. |
| CPO & COO | Product UX, workflows, release coordination | Translates RAG capabilities into clear user journeys, demos, and milestone tracking. |
| Lead Designer & CMO | Visual system, brand voice, content & outreach | Maintains `css/style.css`, editorial copy, and member-page presentation. |

Individual team pages complement these roles with personal bios, real (non-AI) photographs, CVs, and social links so accountability is transparent.

## 3. Technologies Used

The application follows a static-first web archetype tailored for GitHub Pages:

**HTML5:** Semantic multi-page structure (`index.html` and `404.html` at the root; secondary views under `public/`), keeping auxiliary blocks in `<aside>` and avoiding inline scripts or styles on member profiles.

**CSS3:** Centralized design tokens and layout primitives in `css/style.css`, paired with focused stylesheets where needed (such as `css/partners.css` and `css/team-profile.css`) so visual rules stay modular without bloating global styles.

**Client-Side JavaScript:** Lightweight, progressive scripts (such as navigation toggling, the RAG simulator on `product.html`, and client-side validation/feedback on `contact.html`) with no backend database persistence.

**Static Assets & Data:** Compressed real photographs and downloadable PDF CVs organized under `assets/images/` and `assets/docs/` (or their corresponding `public/assets/` paths).

## 4. Partner Selection

The partners section highlights five real companies that map directly to the layers of an enterprise RAG stack (framed as ecosystem alignment for the academic case study rather than signed commercial contracts):

- **Mistral AI:** European LLM options supporting data-sovereignty narratives and cost/latency trade-offs.
- **Pinecone:** Managed vector database infrastructure for low-latency semantic retrieval over document chunks.
- **LangChain:** Orchestration ecosystem for document loaders, permission-aware retrieval chains, and citation-ready prompts.
- **Hugging Face:** Open ecosystem for embeddings, tokenizers, and evaluation benchmarks to reduce single-vendor lock-in.
- **Microsoft Azure:** Enterprise cloud foundation for identity (SSO), governance, and network isolation in regulated deployments.

## 5. Description of Your Team Work

Work was divided into parallel tracks anchored to a shared repository layout:

- **Architecture & Navigation:** Agreed on root entry points (`index.html`, `404.html`), shared stylesheets (`css/style.css`), and secondary pages inside `public/`.
- **Feature & Content Modules:** Built product/pricing views, the partners directory, the contact form, and individual member profile pages in English for technical consistency.
- **Integration & Review:** Cross-checked class names, relative links, and requirements checklists before merging updates into the deployment branch.

## 6. Problems During the Development

- **Relative Path Mismatches Across Nesting Levels:** Moving pages into `public/` or `public/team/` broke `css/`, `js/`, image, and CV links (`../` vs. `../../` vs. `assets/` inside `public/`). **Resolution:** Standardized paths per directory depth and verified broken assets via browser DevTools (404 checks).
- **CSS Class & Stylesheet Drift:** Member and partner drafts initially introduced ad-hoc class names or mismatched stylesheet references (e.g., `estilos.css` vs. `style.css`). **Resolution:** Consolidated around global classes in `css/style.css` and isolated page-specific rules into dedicated stylesheets.
- **HTML/Markup Hygiene & Constraints:** Early drafts contained unclosed tags, inline layout styles, unwanted ARIA attributes, or JS hooks on static profile pages. **Resolution:** Cleaned markup to match team constraints and removed unnecessary attributes/scripts.
- **GitHub Pages Branch & Root Publishing:** Serving from the master branch at `/` (root) required confirming that `index.html` sits at the repository root, checking Actions/Pages status, and accounting for Linux case sensitivity on asset filenames.

## 7. Conclusions

DocuMind AI proved to be a strong fit for Practical Work II: citation-first RAG and GDPR compliance give the startup a clear, defensible niche while remaining easy to illustrate through static UI components and client-side demos. Collaborating across distinct roles worked best when paired with a single CSS contract and explicit path conventions. Technically, keeping the stack strictly to HTML, CSS, and vanilla JS delivered fast, predictable GitHub Pages hosting and reinforced how much polish comes from disciplined file organization and QA before submission.
