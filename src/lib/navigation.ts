/** Site navigation, from docs/reference/Post237-Proposed-Sitemap.md. Labels stay consistent everywhere. */
export type NavItem = {
  label: string;
  href: string;
  /** Path prefixes that belong to this section, when they differ from href. */
  sections?: string[];
  children?: { label: string; href: string }[];
};

export const primaryNav: NavItem[] = [
  { label: "Visit & Contact", href: "/visit" },
  {
    label: "Join",
    href: "/join",
    children: [{ label: "New Member Guide", href: "/join/new-members" }],
  },
  {
    label: "Events",
    href: "/events",
    children: [{ label: "Past Events", href: "/events/archive" }],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Amateur Radio Club (W6TAL)", href: "/programs/amateur-radio" },
      { label: "Scholarship", href: "/programs/scholarship" },
      { label: "Oratorical Contest", href: "/programs/oratorical" },
      { label: "Boys & Girls State", href: "/programs/boys-girls-state" },
    ],
  },
  {
    label: "Get Help",
    href: "/veteran-assistance",
    sections: ["/veteran-assistance", "/services"],
    children: [
      { label: "Honor Guard & Funeral Honors", href: "/services/honor-guard" },
      { label: "Flag Retirement", href: "/services/flag-retirement" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Post Officers", href: "/about/officers" },
      { label: "Our History", href: "/about/history" },
      { label: "Pleasanton Veterans Memorial", href: "/about/veterans-memorial" },
    ],
  },
];

export const donateNav: NavItem = {
  label: "Donate",
  href: "/donate",
  children: [{ label: "Community Impact", href: "/donate/impact" }],
};

/** True when `pathname` is within the item's section. */
export function isCurrentSection(pathname: string, item: NavItem): boolean {
  return (item.sections ?? [item.href]).some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
