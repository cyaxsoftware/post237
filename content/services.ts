// Get Help, Honor Guard and Flag Retirement content. Interim source until Supabase (#16).
// Crisis and VA details were checked against the official sites on 2026-11-28; recheck at least yearly.
import type { z } from "zod";
import type { Services } from "@/lib/content/schema";

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const services: z.input<typeof Services> = {
  crisis: [
    {
      name: "Veterans Crisis Line",
      description:
        "Free, confidential support 24 hours a day for veterans, service members, Guard and Reserve members, and the family and friends who support them. You don't need to be enrolled in VA benefits or health care.",
      phone: "988",
      phoneLabel: "Dial 988, then press 1",
      sms: "838255",
      url: "https://www.veteranscrisisline.net/get-help-now/chat/",
      urlLabel: "Chat online",
    },
  ],
  claims: [
    {
      name: "American Legion service officers",
      description:
        "Accredited American Legion service officers help veterans and families with VA disability claims and appeals, free of charge.",
      url: "https://calegion.org/vso/",
      urlLabel: "Find a Department of California service officer",
    },
    {
      name: "VA accredited representative finder",
      description: "Search for a VA-accredited representative or veterans service organization near you.",
      url: "https://www.va.gov/get-help-from-accredited-representative/find-rep/",
      urlLabel: "Find an accredited representative",
    },
    {
      name: "Alameda County veterans services",
      description: "The county's veterans services office can also help with VA benefits and local programs.",
      url: "https://www.alamedacountysocialservices.org/our-services/Veterans/services",
      urlLabel: "Alameda County veterans services",
    },
  ],
  community: [
    {
      name: "211",
      description:
        "A free, confidential referral line for local help with housing, food, utilities and other needs. 211 is not an emergency number.",
      phone: "211",
      url: "https://211.org/",
      urlLabel: "211.org",
    },
  ],
  postRole:
    "Post 237 members can listen, answer questions and point you to the right resource. Post members are not accredited representatives and can't file a VA claim for you, but we can help you reach someone who can.",
  honorGuard: {
    familyFirstStep:
      "Military funeral honors are requested by the funeral director or the family's representative. Contact the service branch at least 48 to 72 hours before the service.",
    branches: [
      { branch: "Army", phone: "(253) 966-5890" },
      { branch: "Marine Corps", phone: "(866) 826-3628" },
      { branch: "Navy", phone: "(800) 326-9631" },
      { branch: "Air Force and Space Force", phone: "(707) 424-5252" },
      { branch: "Coast Guard", phone: "(510) 437-5608" },
    ],
    postSupport:
      "If you can't arrange a military honor guard for your veteran, contact the Post and we will try to help.",
    whatToPrepare: [
      "Proof of the veteran's honorable service, such as a DD-214. We'll tell you how to share it securely; please don't email it.",
      "The flag to be folded and presented.",
      "The date, time and place of the service.",
    ],
    burialFlag: {
      form: {
        name: "VA Form 27-2008",
        description: "Application for United States Flag for Burial Purposes",
        url: "https://www.va.gov/find-forms/about-form-27-2008/",
        urlLabel: "Get VA Form 27-2008",
      },
      whereToTakeIt: [
        "A funeral director",
        "A VA regional office",
        "A U.S. post office (call ahead to make sure they have flags)",
      ],
    },
    resources: [
      {
        name: "Military OneSource",
        description: "Help arranging military funeral honors.",
        phone: "(800) 342-9647",
      },
      {
        name: "VA burial flags",
        description: "Who can receive a burial flag and how.",
        url: "https://www.va.gov/burials-memorials/memorial-items/burial-flags/",
        urlLabel: "VA burial flag information",
      },
    ],
  },
  flagRetirement: {
    intro:
      "Worn, faded or torn U.S. flags can be dropped off for respectful retirement at three public drop boxes in Pleasanton and Dublin.",
    dropBoxes: [
      {
        name: "Bernal and Kottinger",
        location: "Corner of Bernal Avenue and Kottinger Drive, Pleasanton",
        mapUrl: map("Bernal Ave & Kottinger Dr, Pleasanton, CA"),
      },
      {
        name: "Peters Avenue",
        location: "Peters Avenue between Rose Avenue and Division Street, Pleasanton",
        mapUrl: map("Peters Ave & Rose Ave, Pleasanton, CA"),
      },
      {
        name: "Camp Parks Military Museum",
        location: "Camp Parks Military History Museum, behind the Pass Office, Dublin",
        mapUrl: map("Camp Parks Military History Museum, Dublin, CA"),
      },
    ],
    howRetired: "Collected flags are retired with ceremony by local Scout troops, in accordance with the U.S. Flag Code.",
  },
  verify: [
    "Service Officer: confirm the Post's referral role and that the Department of California service officer page is the right contact.",
    "Honor Guard branch phone numbers (from the current site's Alameda County directory).",
    "Honor Guard: how families should share a DD-214 securely.",
    "Flag drop boxes: confirm all three are still in place, and the exact spots.",
    "Removed from the old site: named Department contacts (Steve Bell, Raven Friend), the county VSO directory with addresses, the Oakland homelessness line, the old 1-800 crisis number and the '211 emergency' label.",
  ],
};
