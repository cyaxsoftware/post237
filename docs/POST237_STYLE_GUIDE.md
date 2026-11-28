# Post 237 style guide

The approved homepage in `reference/approved-homepage.png` sets the visual direction for a public site serving veterans, families and neighbors in Pleasanton and the Tri-Valley.

| Token | Value | Use |
| --- | --- | --- |
| Paper | #FAF3E8 | Ivory page and masthead |
| Navy | #071F32 | Navigation and footer |
| Ink | #101B29 | Text on light backgrounds |
| Muted | #4F5A62 | Supporting text |
| Brass | #A76B19 | Thin editorial rules |
| Gold | #E9AE40 | Donate button with dark text |
| Link | #123D78 | Underlined links on ivory |
| Light text | #FFF9ED | Text on navy or dark hero |

Use Libre Baskerville with Georgia fallback for masthead and headlines. Use Georgia for editorial body copy, and Source Sans 3 with system fallbacks for forms, compact labels and event metadata. Start with 18 px body text and a 1.55 line height. Use responsive heading sizes, roughly 65-character article line lengths, and a spacing scale of 8, 16, 24, 32, 48 and 64 px. Use 8 to 12 px radii on inset photos, thin rules, and few shadows. The color and type values are proposed implementation choices.

## Homepage layout

| Area | Design |
| --- | --- |
| Masthead | Center American Legion Post 237 above a small Pleasanton, California line. Flank the name with brass rules on wide screens. Link the wordmark to Home. |
| Navigation | Navy band with Visit & Contact, Join, Events, Programs, Get Help, About and a gold Donate button. On phones, use a keyboard-operable menu and keep Donate visible. |
| Hero | Full-width hall photo with the entrance on the right. Position the white Post title, location and ivory Plan a Visit button on the left. Keep the copy and controls in HTML and apply the dark gradient in CSS. |
| Coffee and calendar | Ivory two-column editorial row with a thin divider. Place the coffee photo and invitation on the left. Put a compact ruled event list with View Calendar on the right. |
| Memorial Building | Pair the bronze statue photo with brief context and Learn About the Post. Keep the Veterans Memorial Building distinct from the memorial at Pioneer Cemetery. |
| Footer | Navy, with light text, Visit & Contact, directions, Donate, and approved social links. |

Use a desktop content width near 1,350 px with responsive gutters. The hero stays edge to edge. On phones, preserve the doorway with a focal crop around 68% horizontal or move the title onto a navy block above the image. Stack coffee, events and the memorial feature in reading order. Maintain visible focus, readable links, adequate touch targets and WCAG 2.2 AA contrast, including over the mobile hero crop.

## Image assets

| File under assets/ | Placement | Cropping and alternative text |
| --- | --- | --- |
| `post237-hall-hero.png` | Full-width hero | Keep the gable, entry and stairs recognizable. Suggested alt if meaningful is “Front entrance of the Pleasanton Veterans Memorial Building.” |
| `saturday-coffee.png` | Saturday Coffee | Keep the mug and steam in frame. The invitation reads **All veterans are welcome.** Empty alt is suitable if the image is decorative. |
| `veteran-statue.png` | Memorial Building feature | Keep the seated figure, hands and cane in frame. Suggested alt is “Bronze statue of a seated veteran beside the Veterans Memorial Building.” |

The images are generated illustrations. Check facade details and sculpture against the supplied references before public use. The statue image omits the bench inscription. These are PNG masters. Generate appropriately sized WebP or AVIF derivatives for delivery, declare dimensions, give the hero loading priority and defer below-fold media. Reuse official marks only when the Post provides approved files.

## Content and reusable components

Use shared header, footer, button, event list, page masthead and editorial feature components. Keep menu names consistent with the sitemap. Use real event records and an accurate empty state. Display date, local time, audience and status when known. Share one event source across the homepage, Visit and Events. The mockup event labels are layout examples. Confirm Saturday Coffee hours before publishing them and retain the all-veterans invitation.
