// Post-wide contact details. Interim source until Supabase (#16). Unconfirmed facts are listed
// under `verify` and tracked in issue #15.
import type { z } from "zod";
import type { Site } from "@/lib/content/schema";

export const site: z.input<typeof Site> = {
  name: "American Legion Post 237",
  shortName: "Post 237",
  city: "Pleasanton, California",
  building: "Veterans Memorial Building",
  address: { street: "301 Main Street", city: "Pleasanton", state: "CA", zip: "94566" },
  mailingAddress: { line1: "P.O. Box 823", city: "Pleasanton", state: "CA", zip: "94566" },
  phone: "(925) 398-3684",
  email: null,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=301+Main+St+Pleasanton+CA+94566",
  entrance: "Enter from Bernal Avenue.",
  cityRentalUrl:
    "https://www.cityofpleasantonca.gov/your-community/recreation/facility-picnic-rentals/#event-venues",
  social: [
    { network: "Facebook", url: "https://www.facebook.com/legionpost237", handle: "@legionpost237" },
    { network: "Instagram", url: "https://www.instagram.com/legionpost237", handle: "@legionpost237" },
    { network: "X", url: "https://x.com/legionpost237", handle: "@legionpost237" },
  ],
  verify: [
    "Public email address: the current site hides it from automated reading; confirm the monitored mailbox.",
    "Entrance wording: the current site says 'Enter from Bernal St.'; confirm the street name and which door visitors use.",
    "Confirm who owns and monitors the Facebook, Instagram and X accounts.",
  ],
};
