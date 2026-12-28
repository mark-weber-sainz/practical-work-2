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
| Person 4 | Lead Designer (UX/UI) + CMO | Visual identity, design system, brand voice, mockups, and blog content. | `css/`, `images/`, about/team/blog pages, design section of this README. |

Each member also owns an individual profile in `public/team/miembroX.html`, with at least two real photos, a CV PDF in `docs/`, and social links. This README records the shared project roles; the section below is specifically Dan's Person 3 contribution, not the complete DDD for all four members.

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

“Nothing added to commit but untracked files present” means Git sees new files, but they have not been staged for a commit yet. It is not a push error. Add the files, commit them, then push:

```bash
git add README.md docs/DocuMind_Product_Dossier.md docs/DocuMind_Product_Dossier.pdf
git commit -m "Add product dossier and Person 3 operational criteria"
git push -u origin HEAD
```
