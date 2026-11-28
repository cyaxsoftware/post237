// Donate and Community Impact. Interim source until Supabase (#16); Stripe giving is #18.
// Every recipient, address and phrase here needs Finance Officer sign-off before launch:
// set `approved: true` only after that, which removes the pending notice from the pages.
import type { z } from "zod";
import type { Giving } from "@/lib/content/schema";

export const giving: z.input<typeof Giving> = {
  approved: false,
  intro:
    "Your gift supports veterans, servicemembers and youth programs in Pleasanton and the Tri-Valley.",
  online: [
    {
      name: "PayPal",
      description: "Give securely with your PayPal account or a card.",
      url: "https://www.paypal.com/donate/?business=calegionpost237%40gmail.com&currency_code=USD",
      label: "Give with PayPal",
    },
    {
      name: "Venmo",
      description: "Send a gift from the Venmo app.",
      url: "https://account.venmo.com/u/post237americanlegion",
      label: "Give with Venmo",
      handle: "@post237americanlegion",
    },
  ],
  mail: {
    payableTo: "American Legion Post 237",
    lines: ["American Legion Post 237", "Attn: Finance Officer", "P.O. Box 823", "Pleasanton, CA 94566"],
  },
  uses: [
    "Help for local veterans and their families",
    "Youth programs: scholarships, the Oratorical Contest and Boys & Girls State",
    "Support for servicemembers and military families",
    "Community partners such as Fisher House, the Taylor Family Foundation and Hope Hospice",
  ],
  vehicle: {
    enabled: false,
    provider: "Car Donation Services",
    phone: "(888) 686-4483",
    url: "https://www.cardonationservices.com/203/donate-a-car-american-legion-post-237-pleasanton/",
    instructions: "Tell them you want to donate to The American Legion Post 237 in Pleasanton, CA.",
  },
  impact: {
    intro:
      "Choosing where our funds go is a careful process. These are some of the organizations Post 237 members support with their time and gifts.",
    partners: [
      {
        name: "Fisher House Foundation",
        about:
          "Fisher Houses give military and veterans' families a free place to stay close to a loved one receiving medical care.",
        postRole: "Post 237 encourages members and friends to support Fisher House.",
        url: "https://www.fisherhouse.org/",
      },
      {
        name: "The Taylor Family Foundation",
        about:
          "Camp Arroyo in Livermore offers summer camp and wellness programs for children and teens living with serious chronic illnesses.",
        postRole: "Post members toured the camp with its volunteers and joined its annual fundraiser.",
        url: "https://ttff.org/",
      },
      {
        name: "Hope Hospice",
        about: "Hope Hospice provides end-of-life care and grief support in the Tri-Valley.",
        postRole: "Post members helped with Hope Hospice's veterans quilt program.",
        url: "https://hopehospice.com/",
      },
    ],
  },
  verify: [
    "Finance Officer: confirm the PayPal account (the old site's button pays calegionpost237@gmail.com) and the Venmo account (@post237americanlegion). The old site's footer also linked a different Venmo code URL.",
    "Finance Officer: mail-in attention line. The old PayPal page says 'Attn: Finance Officer'; the Venmo page names an individual.",
    "Finance Officer: approved tax language. The old site says '501 (c) 19' and 'tax-deductible' with no EIN; nothing about deductibility is published until this is approved.",
    "Vehicle donations (Car Donation Services): still active? Hidden until confirmed.",
    "Community Impact: confirm current relationships, add dates, amounts and approved photos.",
  ],
};
