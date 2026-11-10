# Portfolio design and implementation brief

Status: completed documentation-planning step. The résumé has been inspected; the owner-provided robotic-grape concept is authoritative, with visual refinements open for later inspiration review. No interface implementation is included.

## Purpose and evidence

Build a recruiter-facing portfolio for Nhan Tran, a Johns Hopkins computer science student seeking software engineering and AI/ML research opportunities, with biomedical applications as a connecting theme. Lead with concrete work and explain technical decisions clearly.

Reviewed: root `AGENTS.md`, `CLAUDE.md`, `README.md`, app source, package configuration, and repository file inventory. The app is an unchanged Next.js starter: Next.js 16.3.5, React 19.2.8, strict TypeScript, Tailwind CSS 4, npm lockfile, Geist font setup, and ESLint. Only `/` currently exists. No project imagery, tests, or formatter configuration was found. Existing owner edits to README.md, AGENTS.md, and .gitignore are outside this commit.

The latest software résumé at `references/private/Nhan_Software_Resume.pdf` was successfully read in place using macOS PDFKit (one page). `git check-ignore -v` confirms `/references/private/` is ignored by .gitignore. The source was not copied, moved, renamed, or added to Git. Only portfolio-relevant facts are summarized below.

The audience is technical recruiters, engineering hiring managers, and research mentors in AI/ML, biomedical imaging, computational medicine, genomics, and surgical technology. The goal is to demonstrate technical depth and complete application delivery with understandable evidence, while supporting the owner's incremental learning of React and TypeScript.

## Verified résumé content and comparison

| Area | Verified portfolio facts |
| --- | --- |
| Education | Johns Hopkins University, Baltimore; B.S. Computer Science, 2025-2028. Coursework: Intermediate Programming, Data Structures and Algorithms, Machine Learning Foundations, Linear Algebra, Probability and Statistics, Scientific Programming in Python. |
| Mayo Clinic | Machine Learning Research Intern, June 2026-Present. Python/MATLAB preprocessing and inference for neuroradiological graph-convolutional models in STEALTH; pipeline input, tensor, and data-flow validation; contribution to glioma-recurrence modeling with imbalanced MRI and biopsy datasets. |
| Johns Hopkins Medicine | Undergraduate Research Assistant, May 2026-Present. Longitudinal liquid-biopsy/genomic analysis involving 300+ breast-cancer patients; Python, Pandas, NumPy, and Matplotlib pipelines for timepoint standardization and variant-allele-frequency analysis; precision-oncology visualizations and statistics. |
| LSCR Lab | Data Engineer Intern, April-August 2026. Alignment of 3D scans with 2D endoscopic video; multimodal surgical-data curation; imaging-format, annotation, and input validation. |
| MUSiiC Lab | Undergraduate Machine Learning Research Assistant, January 2026-Present. Reproducible preprocessing, labeling, dataset versioning, and data splits; hundreds of annotated images for computer vision/U-Net; pathology classifiers evaluated using ROC-AUC, sensitivity, specificity, and confusion matrices; labeling refinement through error analysis. |
| PlasmidCheck | Django, Celery, Redis, PostgreSQL, Plotly.js, Pytest. Authenticated uploads, job-status REST endpoints, access-controlled results, JSON/CSV/TSV downloads, persistent job states, enqueue-after-commit behavior, and duplicate-task handling. |
| Dental classifier | Python, PyTorch, Torchvision, Pandas, PIL. Fine-tuned ResNet-18, custom Dataset/DataLoader, train/validation/test separation, precision/recall/F1 and confusion-matrix evaluation. No numerical model scores are supplied. |
| Languages | Python, Java, HTML/CSS, C#, C++, JavaScript, R, SQL, MATLAB. |
| Tools/frameworks | Codex CLI, NumPy, SciPy, Pandas, PyTorch, AWS, TensorFlow, scikit-learn, Matplotlib, Docker, Neo4j, Django. |

Comparison with AGENTS.md: no conflicting education, employer, role, date, technology, or outcome facts were found. AGENTS.md abbreviates the MUSiiC work; the résumé additionally specifies dataset versioning and data splits. The résumé lists the dental classifier before PlasmidCheck, whereas AGENTS.md explicitly makes PlasmidCheck the first featured project. Preserve that intentional editorial priority rather than treating résumé order as a factual ranking. Normalize technology capitalization only; do not increase ownership or imply clinical validation. “Present” reflects the supplied résumé, not independent verification of employment today.

## Page structure and routes

| Route | Required content, in order |
| --- | --- |
| `/` | Header/navigation; hero; featured work; research and engineering experience; technical toolkit; education; contact; footer |
| `/projects/plasmidcheck` | Back-to-work link; project overview; problem and significance; personal responsibilities; system design; decisions and tradeoffs; testing/evaluation; lessons and next steps; contact/footer |
| `/projects/dental-xray-classifier` | Same case-study structure, emphasizing dataset separation, model training, and evaluation |

Homepage details:

- Hero: name, concise positioning, confirmed current focus, and links to work and contact.
- Featured work: PlasmidCheck first (full-stack), dental X-ray classifier second (ML). Each entry needs a summary, technologies, supported evidence, and internal case-study link. External links appear only after verification.
- Experience: concise list covering Mayo Clinic, Johns Hopkins Medicine, LSCR Lab, and MUSiiC Lab; use the verified dates and contribution scope above.
- Toolkit: group verified skills by purpose, such as software delivery, ML/data analysis, and biomedical computation. Avoid proficiency scores and logo walls.
- Education: university, degree, dates, and selected relevant coursework.
- Contact: supplied email, LinkedIn, and GitHub; omit phone number. Use direct links initially; a contact form belongs to a later milestone.

## Visual and interaction direction

Use a polished, cartoon-inspired robotic-surgery identity that communicates precision, medical robotics, and personality while remaining professional for recruiters and research mentors. This owner-provided concept supersedes the previous restrained dark-technical direction.

- Use clean 2D vector-style artwork with rounded, expressive forms and controlled cartoon styling.
- Make the robotic arms recognizable as surgical technology, but do not copy Intuitive Surgical or any other company's proprietary robotic-system design.
- Keep the grape friendly and stylized, not photorealistic. Avoid a childish, graphic, or gimmicky presentation.
- Use grape purple as a recognizable accent with deep navy, cool blue, teal, soft white, or similar medically technical colors.
- Maintain strong typography, clear project presentation, precise spacing, hierarchy, and readable contrast after the reveal.
- Carry subtle grape, robotic, and surgical motifs into dividers, icons, hover states, or project details without overwhelming the content.
- Keep résumé content and projects more important than decoration.
- Do not use fake terminal interfaces, stock photography, excessive neon, generic particle effects, or unrelated medical imagery.
- Do not depict blood, organs, incisions, injury, gore, or realistic surgery.
- Final font selection, exact color values, exact spacing, motion references, project-card composition, and inspiration-derived details remain refinements that can be adjusted later. No external design attribution is established.

The revealed homepage retains the existing order: hero, featured projects, research and engineering experience, technical toolkit, education, and contact. Grape purple and cool medical-technology accents may continue throughout, with text readability and recruiter usability taking priority.

## Robotic-grape intro sequence and behavior

The full sequence is:

1. A friendly stylized grape is centered on screen.
2. Two friendly robotic surgical arms enter from opposite sides.
3. The grippers gently secure the grape.
4. The arms pull the grape into two halves.
5. The opening between the halves expands into the portfolio.
6. The portfolio interface is revealed from the center, settling naturally into the hero.

Implementation requirements:

- Show a stylized grape centered in a full-viewport overlay above the already-rendered homepage.
- Two friendly robotic surgical arms enter from opposite sides; the grippers gently secure the grape, then pull it apart into two halves.
- The opening between the halves expands into the portfolio, revealing the interface from the center and transitioning naturally into the hero.
- Keep the full sequence approximately 2-3 seconds. Include a visible, keyboard-accessible “Skip intro” control that immediately reveals the homepage.
- Normally play once per browser session; mark completion or skipping for the session. Repeated navigation between portfolio pages must not replay it. If session storage is unavailable, default to skipping rather than repeated interruption.
- For `prefers-reduced-motion: reduce`, provide an immediate or minimal reveal without the arm movement, splitting, or expanding motion.
- Render essential homepage content independently of the intro. It must remain available if JavaScript is disabled, animation code fails, or asset loading fails; the overlay must fail open and must not delay essential content loading.
- Never permanently trap focus or block keyboard navigation. Keep Skip intro reachable with visible focus; avoid focus landing on obscured controls. On skip/completion, remove the overlay and any temporary focus restrictions; if focus was on the removed control, move it to an appropriate visible hero target without stealing focus otherwise.
- Support mobile, tablet, and desktop; keep the grape, arms, and Skip intro within safe viewport bounds, with no horizontal overflow.
- Do not autoplay sound. Prefer lightweight local vector assets and CSS or framework-native animation over a large video file. Justify any animation dependency before installation.

Treat the artwork as decorative, not a claim about clinical procedures or affiliation with a device manufacturer. Keep Skip intro labeled for assistive technology; hide decorative SVG details from the accessibility tree. The intro must remain professional rather than distracting from the work.

## Pending inputs

- Inspiration URL 1
- Inspiration URL 2
- Inspiration URL 3

No external inspiration sites have been reviewed; no external sources or adopted ideas are attributed. The robotic-grape concept comes directly from the owner and is sufficient to begin the intro implementation when requested, without waiting for these URLs. Final font selection, exact color values, exact spacing scale, motion references, project-card composition, and any inspiration-derived details or attribution remain later refinements. Existing Geist setup does not establish the final font choice.

For each supplied site, record section order; type scale; palette, contrast, borders, and surfaces; spacing and density; navigation; motion and hover/focus behavior; project cards and case studies. Document the general principles adopted from each and synthesize one direction without copying branding, prose, or assets.

## Planned components and data

A component is a reusable piece of a page; typed data describes the content that those pieces receive. Keep content separate from layout so factual edits do not require rewriting markup.

```text
app/
  layout.tsx                    shared document shell and metadata
  page.tsx                      homepage composition
  projects/[slug]/page.tsx       shared case-study rendering, added later
  projects/[slug]/not-found.tsx  unknown-project handling, added later
components/
  layout/                       SiteHeader, SiteFooter, Container
  sections/                     Hero, FeaturedWork, Experience, Toolkit,
                                Education, Contact
  intro/                        IntroOverlay, RoboticGrapeScene, SkipIntro
  projects/                     ProjectCard, ProjectCaseStudy
  ui/                           SectionHeading, TextLink, Tag
data/
  portfolio.ts                  typed local content
```

The homepage also composes a small client-side IntroOverlay above independently rendered content; RoboticGrapeScene and SkipIntro belong inside that overlay. Session state and animation lifecycle stay separate from portfolio content data.

Hierarchy: RootLayout contains SiteHeader, page content, and SiteFooter. Home composes the six ordered section components; FeaturedWork renders ProjectCard entries. Each project route supplies one Project to ProjectCaseStudy. Container, SectionHeading, TextLink, and Tag support those components.

Planned TypeScript content contracts (design only; place exported types beside local data initially):

- `Profile`: string name, positioning, currentFocus, and typed contact links (`email`, `linkedin`, `github`).
- `Project`: slug union (`plasmidcheck` or `dental-xray-classifier`), string title and summary, category union (`full-stack` or `machine-learning`), string-array technologies, optional verified repository/demo links, optional approved image with alt text, and ordered case-study sections.
- `CaseStudySection`: stable ID, heading, supported paragraphs, optional evidence and source notes. Missing answers remain explicit `TODO(nhan):` questions during drafting.
- `Experience`: string ID, organization and role, year-month start date, nullable end date (null means current), and string-array supported contribution summaries.
- `SkillGroup`: purpose label and verified skill names.
- `Education`: institution, degree, location, dates, coursework.

Use stable IDs for list rendering and project slugs for route lookup. Keep provenance and unresolved questions with draft content; do not turn missing facts into public claims. Prefer server components; introduce browser-side state only for interactions that need it. No database, authentication, admin tools, or contact backend in the initial static work.

## Responsive layout and accessibility

Use a single-column reading order on small screens, content-driven columns for featured work on wider screens, and a bounded content container. Keep timeline content in document order. Allow skill tags and navigation to wrap; size media within its container with reserved aspect ratios to prevent layout shift. Use readable line lengths and flexible type sizes. Validate at 390 × 844, 768 × 1024, and 1440 × 900, plus narrow-width and zoom checks; exact breakpoints follow content needs.

Use semantic header, navigation, main, section, and footer landmarks; one page heading and ordered subheadings; a skip link; descriptive link text; visible keyboard focus; sufficient target sizes; and WCAG AA contrast. Do not convey meaning through color alone. Supply alt text for meaningful imagery and empty alt text for decoration. Any mobile menu must expose its expanded state, support keyboard operation and closing, and preserve focus sensibly. Respect prefers-reduced-motion; content must remain available without animation. Avoid nested interactive controls in cards and unintended horizontal scrolling.

## Content, privacy, and research constraints

The résumé is now verified and is not a pending input. Keep it private and ignored: never publish or bundle the original, its phone number, or unnecessary personal details. A future download requires a separately approved public-safe artifact; this step adds no download. Contact uses the email, LinkedIn, and GitHub supplied by AGENTS.md; only add external project URLs when verified.

Write concise web copy from verified facts without exaggerating ownership, results, or clinical impact. The résumé does not provide numerical project performance results, detailed tradeoff rationales, complete testing evidence, lessons, or next steps. During case-study authoring, use explicit `TODO(nhan):` questions for unsupported answers rather than invented claims. Omit unavailable links and imagery. These are authoring constraints, not additional pending inputs for this planning step.

Do not expose patient-level data, proprietary datasets, confidential implementation details, internal screenshots, or unpublished research results. Public project evidence must be approved for release; the presence of a topic on the résumé does not authorize disclosure of its underlying data. Keep provenance notes separate from rendered public content.

## Implementation and commit sequence

Each future milestone is separately authorized and receives a small conventional commit after its checks; do not implement later milestones early.

1. Planning: the initial brief was committed as `docs: add portfolio design brief`. This direction update commits only AGENTS.md and this brief as `docs: define robotic surgery reveal`; it does not implement the animation.
2. Foundation: semantic homepage and minimal typed local data. Explain App Router, components, JSX, props, and TypeScript in plain language. Suggested commit: `feat: add portfolio homepage structure`.
3. Design system: implement the owner-provided robotic-grape identity, responsive layout, navigation, and accessible interactions when requested. The intro can proceed without external URLs as a separate focused commit (`feat: add robotic grape reveal`), once the homepage can render independently; verify skip, session behavior, reduced motion, keyboard focus, failure fallback, and all three viewport sizes. Fonts, exact tokens, and external inspiration details can be refined later. Suggested design-system commit: `feat: style portfolio design system`.
4. Reusable content model: consolidate typed experience, education, skills, and project data with reusable rendering. Suggested commit: `refactor: organize portfolio content components`.
5. Case studies: shared dynamic project routes, supported content, metadata, and unknown-slug handling. Suggested commit: `feat: add project case studies`.
6. Contact backend: validated contact flow with Zod, server-side validation, loading, success/failure, and spam prevention. Suggested commit: `feat: add validated contact flow`.
7. Persistence: explain and introduce PostgreSQL/Prisma only after static content and components are stable. Suggested commit: `feat: persist contact submissions`.
8. Testing/deployment readiness: targeted Vitest and Playwright coverage, accessibility, responsive and production checks. Suggested commit: `test: cover critical portfolio flows`. Deployment requires its own authorization; authentication/admin remain optional and separately requested.

Read relevant installed Next.js guides before application code changes. Preserve npm and its lockfile. Prefer server components, keep data/presentation/server logic separate, and introduce dependencies only with a clear purpose. Future implementation checks include formatting, lint, TypeScript, relevant tests, production build, keyboard and viewport inspection. Add useful tests with the behavior they verify; the final testing milestone expands critical-flow coverage.

For this documentation-only step, review Markdown structure, factual consistency, whitespace, staged scope, and private-file exclusion. Runtime, build, and viewport checks are not required. No application source files change. The planning step is complete with inspiration-dependent details explicitly deferred.
