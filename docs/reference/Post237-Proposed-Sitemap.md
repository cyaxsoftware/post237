# Post 237 proposed website sitemap

November 28, 2026 · Redesign proposal based on the [Post 237 website audit](https://chatgpt.com/library?file_id=libfile_616ec70cfc908191835dd451f44a9b89&account_id=personal)

## Primary navigation

**Visit & Contact · Join · Events · Programs · Get Help · About · Donate**

The Post logo links to Home. Each primary label opens its landing page. Where a section has child pages, its submenu also links to those pages. Keep Donate visible as a button on desktop and easy to find in the mobile menu. The homepage gives visitors direct links to visit, join, get help, view events and programs, and donate. The footer repeats contact information, directions, and verified social links.

## Launch pages

Indentation shows where a page sits in the navigation. Event detail pages open from the calendar or archive.

| Page | Proposed URL | What the page does |
| --- | --- | --- |
| **Home** | `/` | Introduces the Post and the communities it serves. Shows the next public gathering, featured events and programs, and direct links for visiting, joining, assistance, and giving. Pulls event information from the same schedule as Events. |
| **Visit & Contact** | `/visit` | Helps first-time visitors find Saturday coffee, the Bernal Street entrance, directions, and the meeting address. Publishes the mailing address, phone, email, and a monitored inquiry path. Sends rental inquiries to the City of Pleasanton. |
| **Join** | `/join` | Explains eligibility, confirmed dues, and how to apply. Gives visitors the approved application, a way to ask the Adjutant a question, and a clear explanation of how service documentation is verified. |
| ↳ New Member Guide | `/join/new-members` | Helps new members get involved. Covers meeting etiquette and attendance, coffee gatherings, covers and uniforms, officer contacts, and the Department's new-member resources. |
| **Events** | `/events` | Lists upcoming recurring and one-time events with dates, times, audience, and any changes. Clearly labels public gatherings and member meetings. Links to individual event details and the past-event archive. |
| ↳ Event Details | `/events/{slug}` | Gives a shareable page for a published event. Shows local date and time, location or access instructions, audience, organizer contact, and status. Shows any approved registration link when relevant. |
| ↳ Past Events | `/events/archive` | Preserves selected recaps, service projects, parades, and photos, including approved links to legacy galleries. |
| **Programs** | `/programs` | Gives families, students, counselors, and radio operators a single starting point for the four current program areas. Shows the next step and current application status where relevant. |
| ↳ Amateur Radio Club (W6TAL) | `/programs/amateur-radio` | Publishes the meetup, entrance, eligibility, guest participation, club contact, and weekly net and repeater details. |
| ↳ Scholarship | `/programs/scholarship` | Explains the college application and testing reimbursement program, who qualifies, approved award terms, timing, and how to apply. |
| ↳ Oratorical Contest | `/programs/oratorical` | Shows the local contest cycle, eligibility, deadlines, entry instructions, and National Legion resources. Shows a closed or awaiting-dates status between cycles. |
| ↳ Boys & Girls State | `/programs/boys-girls-state` | Explains eligibility, the counselor nomination path, local schools or communities served, and links to the California program. |
| **Get Help** | `/veteran-assistance` | Gives veterans and families distinct paths to immediate help, accredited claims assistance, and local Post referrals. Explains the Post's role and links to verified resources. Also links to Honor Guard and flag drop-off information. |
| ↳ Honor Guard & Funeral Honors | `/services/honor-guard` | Helps families find official military funeral honors, request a burial flag, and contact the Post about local support. Explains what families need to prepare and how to coordinate securely. |
| ↳ Flag Retirement | `/services/flag-retirement` | Shows verified flag drop boxes with directions and explains how donated flags are retired. |
| **About** | `/about` | Introduces the Post's mission, service area, and role in the local veterans community. Links to leadership, history, the cemetery memorial, and community impact. |
| ↳ Post Officers | `/about/officers` | Lists current officer roles and names with a term or review date and a clear route for contacting the Post. |
| ↳ Our History | `/about/history` | Preserves the Post's founding story, Memorial Building history, past commanders, and approved archival photos and video. Uses dates verified by the Historian. |
| ↳ Pleasanton Veterans Memorial | `/about/veterans-memorial` | Describes the Pioneer Cemetery memorial and its dedication. Provides the cemetery location, directions, photos, and the dedication gallery. |
| **Donate** | `/donate` | Gives donors one page for approved PayPal, Venmo, and mail-in instructions. Links to impact stories and uses Finance Officer-approved recipient details and giving language. |
| ↳ Community Impact | `/donate/impact` | Shows which organizations and projects the Post has supported. Uses approved photos and dated examples to give donors context for where support has gone. |

## Supporting pages and launch decisions

| Page or feature | Proposed placement | Design decision |
| --- | --- | --- |
| Privacy notice | `/privacy`, footer | Publish a plain-language description aligned with the final inquiry form, analytics, and external services. |
| Page Not Found | 404 template | Help visitors recover with links to Home, Visit & Contact, Events, and Get Help. |
| Vehicle donations | Section on Donate, if approved | Carry forward the provider link and contact only after the Finance Officer confirms the arrangement. A separate page is optional if the instructions warrant it. |
| Merchandise | Future section, if approved | Decide whether to retain the store after confirming who owns fulfillment. Review the category and both product URLs individually at cutover. |
| Chat | Optional contact channel | Include only if the Post confirms who monitors it and where messages go. |

### Legacy navigation and content

- Redirect `/index.html` to Home. Send `/membership.html` and `/join.html` to Join, the two veteran service officer pages to Get Help, and the PayPal and Venmo pages to Donate.
- Send the old calendar and past-events URLs to Events and Past Events, respectively. Map the remaining legacy pages to their corresponding destinations and record individual decisions for the vehicle and store pages.
- Link the Department new-member guide from the New Member Guide. Keep City rentals under Visit & Contact and link to the cemetery memorial from About. Both places have similar names and serve different visitor needs.
- Use one maintained event record for homepage features, event listings, and event details. Use one program record for status, deadlines, and application links wherever a program appears.