# Legacy URL redirects

Every page of the old Weebly site (the 24 entries in the [audit](reference/Post237-Website-Audit.md) migration inventory) redirects to its successor. The mapping lives in [`src/lib/redirects.ts`](../src/lib/redirects.ts) and is applied by `next.config.ts`.

- **Permanent (308):** search engines move their index to the new page.
- **Temporary (307):** pages awaiting an owner keep-or-retire decision (issue #15). Change the destination and set `permanent: true` once decided.

| Old URL | New page | Type | Note |
| --- | --- | --- | --- |
| `/index.html` | `/` | Permanent | Homepage |
| `/our-history.html` | `/about/history` | Permanent | History |
| `/membership.html` | `/join` | Permanent | Consolidated join page |
| `/join.html` | `/join` | Permanent | Consolidated join page |
| `/post-237-new-member-info.html` | `/join/new-members` | Permanent | New Member Guide |
| `/post-officers.html` | `/about/officers` | Permanent | Officers |
| `/where-we-donate.html` | `/donate/impact` | Permanent | Community Impact |
| `/past-events.html` | `/events/archive` | Permanent | Past Events |
| `/pleasanton-veterans-memorial.html` | `/about/veterans-memorial` | Permanent | Pioneer Cemetery memorial |
| `/calendar.html` | `/events` | Permanent | Events |
| `/paypal.html` | `/donate` | Permanent | Consolidated donate page |
| `/venmo.html` | `/donate` | Permanent | Consolidated donate page |
| `/w6tal.html` | `/programs/amateur-radio` | Permanent | Amateur Radio Club |
| `/vso.html` | `/veteran-assistance` | Permanent | Get Help |
| `/scholarship.html` | `/programs/scholarship` | Permanent | Scholarship |
| `/oratorical-contest.html` | `/programs/oratorical` | Permanent | Oratorical Contest |
| `/boys--girls-state.html` | `/programs/boys-girls-state` | Permanent | Boys & Girls State |
| `/honor-guard.html` | `/services/honor-guard` | Permanent | Honor Guard |
| `/flag-retirement.html` | `/services/flag-retirement` | Permanent | Flag Retirement |
| `/veteran-service-officers.html` | `/veteran-assistance` | Permanent | Get Help (directory merged) |
| `/vehicles.html` | `/donate` | Temporary | Interim: vehicle donations pending Finance Officer decision |
| `/store/c1/Featured_Products.html` | `/donate` | Temporary | Interim: store keep-or-retire decision pending |
| `/store/p2/Proud_to_be_a_Veteran_Tee_Shirt.html` | `/donate` | Temporary | Interim: store keep-or-retire decision pending |
| `/store/p4/Proud_to_be_an_American.html` | `/donate` | Temporary | Interim: store keep-or-retire decision pending |

## Checking

- `npm run check` includes a unit test that every audit URL has a redirect and every destination page exists.
- `npm run check:redirects -- <base URL>` requests each old URL against a running site (dev, `npm run preview`, or a deployed preview URL) and confirms where it lands.
