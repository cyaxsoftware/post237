// About the Post, its history and the Pleasanton Veterans Memorial. Interim source until Supabase (#16).
// History facts come from the current site's "Our History" page; the Historian should review them.
import type { z } from "zod";
import type { About } from "@/lib/content/schema";

export const about: z.input<typeof About> = {
  intro:
    "American Legion Post 237 has served veterans, their families and the Pleasanton community since 1920. We meet at the Veterans Memorial Building on Main Street, support veterans and youth programs across the Tri-Valley, and keep the memory of those who served.",
  pillars: [
    { name: "Veterans", text: "Helping veterans and their families get the care and benefits they earned." },
    { name: "National Security", text: "Supporting a strong defense and the people who serve in it." },
    { name: "Americanism", text: "Promoting patriotism, civic education and respect for the flag." },
    { name: "Children & Youth", text: "Sponsoring youth programs, scholarships and support for military families." },
  ],
  history: [
    {
      heading: "The American Legion",
      body: [
        "The American Legion was founded by veterans at the end of World War I and chartered by Congress in 1919. It is the nation's largest veterans service organization. Thousands of posts were chartered in its first year alone.",
      ],
    },
    {
      heading: "Post 237's founding",
      body: [
        "Post 237 was chartered in 1920. Its founders had all served in some way in the Great War, and many Pleasanton streets are named after them.",
      ],
    },
    {
      heading: "The Veterans Memorial Building",
      body: [
        "For years the Post met in borrowed buildings around town, until it acquired the property at the corner of Main Street and Old Bernal. The Veterans Memorial Building was built with a special countywide tax; the same architect designed every Veterans Memorial Hall in Alameda County, which is why many of them share features. Its cornerstone is dated 1932.",
        "The building was renovated in 2007, restoring its original look and bringing it up to current codes with new heating, air conditioning and sound.",
      ],
    },
    {
      heading: "A hall with many lives",
      body: [
        "Over the decades the hall has served as the local USO during World War II, as the town's movie theater (its upstairs projection room is still lined with tin plate) and as Pleasanton's first senior center.",
        "Today it hosts weddings, dances, plays, scout meetings, Veterans Day events, St. Patrick's Day dinners, bingo nights, veteran birthdays and memorials for fallen veterans.",
      ],
    },
    {
      heading: "From the Post's ledger",
      body: [
        "In June 1927, newspaper publisher William Randolph Hearst attended a Post 237 meeting, donated $500 to the Post and signed the ledger in blue ink.",
      ],
    },
    {
      heading: "Veterans organizations of Pleasanton",
      body: [
        "Post 237 works alongside Veterans of Foreign Wars Post 6298, Pleasanton Military Families and other groups as part of the Veterans Organizations of Pleasanton.",
      ],
    },
  ],
  memorial: {
    intro:
      "The Pleasanton Veterans Memorial at Pioneer Cemetery is dedicated to the veterans of Pleasanton: a place where visitors can reflect on the pride, privilege and responsibility of being an American, remember past veterans and honor those serving today.",
    dedicated: "2016-11-12",
    location: {
      name: "Pleasanton Pioneer Cemetery",
      address: "5780 Sunol Boulevard, Pleasanton, CA 94566",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=5780+Sunol+Blvd+Pleasanton+CA+94566",
    },
    visit: "Visitors are invited to stop by, read the names of Pleasanton's veterans aloud, and pause beside the flag.",
  },
  verify: [
    "Historian: review all history text (charter 1920, cornerstone 1932, 2007 renovation, the 1927 Hearst visit, USO / theater / senior center uses).",
    "Historian: the Past Events page mentions a Post 237 centennial in 2022, which doesn't match a 1920 charter.",
    "Which Pleasanton streets are named after the founders? (would make a good addition)",
    "Memorial: who built and maintains it, and real photos to replace the placeholder image.",
    "Memorial dedication gallery: the old site's SmugMug link uses a retired Flash viewer; provide a current album link.",
    "The Post's own mission statement, if it has one.",
  ],
};
