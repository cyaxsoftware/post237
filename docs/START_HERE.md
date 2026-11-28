# Start here

Build the American Legion Post 237 public website using the approved heritage homepage design. Start with the homepage and shared site shell, then implement the public sitemap. Design for veterans, families and supporters looking to visit, join, get help, find events and programs, or donate.

## Project inputs

1. [Approved homepage mockup](reference/approved-homepage.png) for composition and visual hierarchy.
2. [Style guide](POST237_STYLE_GUIDE.md) for design tokens, components, responsive behavior and asset placement.
3. [Proposed sitemap](reference/Post237-Proposed-Sitemap.md) for routes, page purposes and navigation.
4. [Website audit](reference/Post237-Website-Audit.md) for functional requirements, current workflows and legacy URLs.
5. `assets/` for the three standalone PNG masters.

Read any local project instructions and inspect the workspace before making changes. Use the proposed sitemap for route structure and the audit for behavior and migration. Record content conflicts for Post review. The heritage design and **All veterans are welcome** wording for Saturday Coffee are approved inputs.

| Phase | Work | Acceptance criteria |
| --- | --- | --- |
| 1. Inspect and scaffold | Review current files, project instructions, tooling and deployment configuration. If no framework exists, choose a maintainable implementation suited to public pages and volunteer updates. Document local build and preview. | The project builds and previews from a clean checkout with documented commands. |
| 2. Deliver homepage preview | Build the shared shell, mobile navigation, photo hero, coffee invitation, events list and memorial section. Use the supplied imagery with live HTML copy. | Desktop follows the approved composition. Mobile preserves clear tasks, readable text and the hall entrance. Keyboard navigation and focus work. |
| 3. Add pages and editing | Implement the proposed fixed routes and event-detail template. Share event data between surfaces. Give designated volunteers a documented update and publish path for schedules, programs, officers and contacts. | Every primary action works. One event update is reflected everywhere it appears. Cancellations, recurring exceptions, and public vs. member audiences are represented. |
| 4. Migrate and connect | Work through the audit's P0 requirements. Confirm inquiry and application routing, accredited assistance referrals, and donation destinations. Map all 24 known Weebly entries to a relevant successor or a documented retirement. | Approved form and handoff tests pass. Legacy links reach the intended destinations. Ordinary contact forms never request service documents or payment details. |
| 5. Validate launch readiness | Check mobile and keyboard use, accessibility, crop behavior, metadata, redirects, and the main visitor tasks. Log content ownership and remaining approvals. | A working preview demonstrates each core visitor journey and records the launch checks still awaiting Post verification. |

Confirm Saturday Coffee hours and entrance details, public meeting rules, dues, application ownership, program dates, officer terms, official assistance resources and Finance Officer-approved donation details. Verify hall and statue image accuracy before public use. Keep merchandise, vehicle donations, chat, announcements and RSVPs optional pending Post approval and ownership. The framework, CMS and hosting are open decisions unless project instructions settle them.

Begin with a concise repo assessment and implementation sequence, then build and verify the homepage in the normal local preview. Continue independent work while tracking owner decisions. Schedule production deployment as a separate approved cutover.
