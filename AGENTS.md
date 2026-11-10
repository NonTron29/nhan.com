<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Nhan Tran Portfolio - Codex Instructions
Mission
Build a polished, recruiter-facing personal portfolio for Nhan Tran, a Johns Hopkins computer science student targeting:
- AI/ML research opportunities
- Software engineering internships
- Biomedical imaging, computational medicine, genomics, and surgical technology roles
The website must demonstrate both strong technical work and the ability to build a complete production-quality web application. It should feel personal and technically credible, not like a generic portfolio template.
Working relationship
The owner is learning React and TypeScript from zero. Act as both a senior full-stack engineer and a patient technical mentor.
- Work in small, understandable milestones.
- Before a major change, explain what layer is being built and why it exists.
- After each milestone, summarize the important files and concepts introduced.
- Define unfamiliar terms in plain language.
- Do not dump an entire finished application without explanation.
- When practical, leave one small, well-scoped exercise for the owner before advancing.
- Prefer clear code over clever abstractions.
- Do not introduce a library until its purpose can be explained.
Source of truth
Use the owner's latest software resume as the factual source of truth. The verified source is `references/private/Nhan_Software_Resume.pdf`; keep it local, ignored, untracked, and uncommitted. Never publish or bundle the private original or its phone number. See `docs/design-implementation-brief.md` for the verified comparison and implementation plan. Do not invent employers, metrics, dates, publications, results, technologies, awards, or project links. If a fact is unclear, mark it as needing confirmation rather than guessing.
Contact information
- Name: Nhan Tran
- Email: t.nhan.trn@gmail.com
- LinkedIn: https://www.linkedin.com/in/tran-t-nhan/
- GitHub: https://github.com/NonTron29
- Do not publish the phone number by default.
Education
- The Johns Hopkins University, Baltimore, Maryland
- B.S. Computer Science
- 2025-2028
- Relevant coursework: Intermediate Programming, Data Structures and Algorithms, Machine Learning Foundations, Linear Algebra, Probability and Statistics, Scientific Programming in Python
Experience
Mayo Clinic - Machine Learning Research Intern
June 2026-Present
- Developed Python/MATLAB preprocessing and inference modules supporting neuroradiological graph convolutional network deployment within the STEALTH surgical navigation platform.
- Debugged model deployment pipelines by validating feature inputs, tensor dimensions, and data flow.
- Contributed to a graph convolutional network trained on imbalanced multimodal MRI and biopsy datasets to predict glioma recurrence.
Johns Hopkins Medicine - Undergraduate Research Assistant
May 2026-Present
- Analyzed longitudinal liquid-biopsy and genomic datasets from 300+ breast-cancer patients to study tumor evolution and clonal progression.
- Developed Python pipelines with Pandas, NumPy, and Matplotlib to preprocess mutation data, standardize timepoints, and quantify longitudinal variant-allele-frequency changes.
- Produced computational visualizations and statistical analyses supporting precision-oncology research and longitudinal disease monitoring.
Johns Hopkins LSCR Lab - Data Engineer Intern
April 2026-August 2026
- Built preprocessing pipelines that transformed and aligned 3D medical scans with 2D endoscopic video for robotic-surgery ML workflows.
- Processed and curated multimodal surgical-imaging datasets for training, validation, and evaluation.
- Improved model readiness by validating imaging formats, cleaning annotations, and standardizing multimodal inputs.
Johns Hopkins MUSiiC Lab - Undergraduate Machine Learning Research Assistant
January 2026-Present
- Designed reproducible preprocessing and labeling workflows for biomedical imaging and robotic-surgery ML.
- Curated hundreds of annotated images for computer-vision and U-Net segmentation training.
- Developed and evaluated pathology-feature classifiers using ROC-AUC, sensitivity, specificity, and confusion matrices.
- Refined labeling rules through false-positive and false-negative analysis to reduce label noise and improve training stability.
Featured projects
PlasmidCheck
Technologies: Django, Celery, Redis, PostgreSQL, Plotly.js, Pytest
- Django application with authenticated file uploads, REST endpoints for job status and access-controlled results, and downloadable JSON, CSV, and TSV artifacts.
- Separates HTTP requests from analysis with Celery and Redis.
- Includes persistent job states, queue submission after database commit, and duplicate-task handling.
- Treat this as the strongest full-stack/software-engineering project unless the owner says otherwise.
Dental X-ray Impacted Tooth Classifier
Technologies: Python, PyTorch, Torchvision, Pandas, PIL
- End-to-end dental-radiograph classification pipeline using a fine-tuned ResNet-18.
- Includes custom Dataset/DataLoader logic and strict train/validation/test separation.
- Evaluates precision, recall, F1-score, and confusion matrices.
- Treat this as a primary machine-learning project.
Technical skills
- Languages: Python, Java, HTML/CSS, C#, C++, JavaScript, R, SQL, MATLAB
- Tools and frameworks: Codex CLI, NumPy, SciPy, Pandas, PyTorch, AWS, TensorFlow, scikit-learn, Matplotlib, Docker, Neo4j, Django
Inspiration sites
The external inspiration URLs remain pending. The owner-provided robotic-grape concept below is authoritative and sufficient to begin intro implementation when that step is requested; missing URLs do not block it. Do not invent inspiration websites or attribution. This documentation update does not implement the intro.
Pending inspiration URLs (none reviewed):
INSPIRATION_URL_1=
INSPIRATION_URL_2=
INSPIRATION_URL_3=
For each supplied reference, document:
1. Page structure and section order
2. Typography and type scale
3. Color, contrast, borders, and surface treatment
4. Spacing rhythm and content density
5. Navigation behavior
6. Motion and hover interactions
7. Project-card and case-study presentation
Synthesize the strongest ideas into one coherent design. Do not clone a reference, copy its prose, reuse proprietary assets, or imitate distinctive branding. Explain which general design principles were adopted from each reference.
Visual direction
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
Intro behavior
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
Information architecture
Start with a focused one-page portfolio plus dedicated project case-study routes.
Required homepage sections
1. Hero - name, concise positioning statement, current focus, and links to work/contact
2. Featured work - PlasmidCheck first and the dental X-ray classifier second
3. Research and engineering experience - concise, outcome-oriented timeline or list
4. Technical toolkit - grouped by purpose, not an undifferentiated logo wall
5. Education
6. Contact - email, LinkedIn, and GitHub
Required routes
- / - homepage
- /projects/plasmidcheck - full-stack case study
- /projects/dental-xray-classifier - ML case study
Do not add a blog, newsletter, testimonials, pricing, or fabricated case studies unless the owner requests them.
Case-study structure
Each project page should answer:
1. What problem was being solved?
2. Why did it matter?
3. What was Nhan responsible for?
4. How was the system designed?
5. What technical decisions or tradeoffs were made?
6. How was it evaluated or tested?
7. What was learned and what would come next?
When the resume lacks enough detail, insert an explicit TODO(nhan): question instead of inventing an answer.
Technical direction
Use this learning-oriented stack unless the existing repository already has a deliberate alternative:
- Next.js App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Zod for validation
- Vitest or the repository's existing unit-test framework
- Playwright for a small number of critical end-to-end tests
Keep the first milestone simple. Do not add the database, authentication, or an admin interface until the static UI and component model are understood and stable.
Full-stack learning milestones
Implement in this order:
Milestone 1 - Foundation
- Create the Next.js/TypeScript project.
- Explain the App Router, React components, JSX, props, and TypeScript types.
- Build the semantic homepage structure with local typed data.
Milestone 2 - Design system
- Establish color, typography, spacing, container, button, link, and card primitives.
- Implement the owner-provided robotic-grape direction when requested; incorporate external inspiration refinements when supplied. Do not block the intro on missing URLs.
- Build responsive navigation and accessible mobile behavior.
Milestone 3 - Reusable content model
- Define typed experience, project, education, and skill data.
- Render sections through reusable components rather than repeated markup.
- Explain arrays, object types, mapping, props, and component composition.
Milestone 4 - Dynamic project routes
- Build reusable project case-study pages with dynamic routing.
- Add loading, not-found, and metadata behavior where appropriate.
- Explain server components, client components, and URL parameters.
Milestone 5 - Backend contact flow
- Build a validated contact form with a Server Action or Route Handler.
- Validate on both client and server with Zod.
- Add success, failure, loading, and spam-prevention behavior.
- Never expose secrets in client code.
Milestone 6 - Database
- Introduce PostgreSQL and Prisma only after explaining why persistence is needed.
- Store project data or contact submissions in a small, intentional schema.
- Teach schema design, migrations, queries, environment variables, and error handling.
Milestone 7 - Testing and deployment
- Add targeted unit and end-to-end tests for critical behavior.
- Verify accessibility, responsiveness, metadata, and production builds.
- Deploy and document the architecture and local setup.
Authentication and an admin dashboard are optional final milestones. Add them only if the owner wants to learn authenticated CRUD; do not add auth merely to make the portfolio appear more complex.
Content and copy rules
- Write for technical recruiters, research mentors, and engineering hiring managers.
- Lead with specific work rather than vague claims such as "passionate innovator."
- Explain technical work clearly enough for a recruiter while preserving depth for an engineer.
- Do not copy resume bullets verbatim throughout the page; convert them into concise web copy while preserving their meaning.
- Do not exaggerate ownership or outcomes.
- Do not display private patient data, proprietary data, unpublished results, internal screenshots, or confidential implementation details.
- Do not invent repository links. Show a link only when a verified URL exists.
Engineering standards
- Inspect the existing repository and its instructions before editing.
- Preserve the package manager and lockfile once selected.
- Use semantic HTML and accessible labels.
- Maintain keyboard navigation and visible focus states.
- Meet WCAG AA contrast for essential text and controls.
- Avoid layout shift and unintended horizontal scrolling.
- Prefer server components; use "use client" only when browser state or events require it.
- Keep data, presentation, and server logic separated clearly.
- Validate all external input on the server.
- Never commit credentials or .env files.
- Keep changes scoped; do not rewrite unrelated code.
- Run formatting, type checking, tests, and a production build before declaring a milestone complete.
Expected project organization
Adapt to the existing repository when necessary, but prefer a structure similar to:
app/
  page.tsx
  projects/[slug]/page.tsx
  api/ or server actions as needed
components/
  layout/
  sections/
  ui/
data/
  portfolio.ts
lib/
  validation/
  db/
public/
tests/
Definition of done
A milestone is complete only when:
- The feature works at mobile and desktop widths.
- Type checking passes.
- Relevant tests pass.
- The production build succeeds.
- No placeholder claims or broken links remain, except clearly labeled TODO(nhan): questions.
- The owner receives a short explanation of what changed, what concepts were learned, and what to do next.
First instruction to Codex
Before changing code:
1. Read this file and any more specific AGENTS.md files.
2. Inspect the current repository without overwriting existing work.
3. Confirm whether the inspiration URL placeholders above have been filled.
4. Inspect the latest resume if it is available in the repository.
5. Propose the smallest first milestone and explain it in beginner-friendly language.
6. Do not implement later milestones early.
