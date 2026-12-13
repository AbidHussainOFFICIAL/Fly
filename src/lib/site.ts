export interface Social {
  name: "Instagram" | "Facebook" | "LinkedIn" | "X" | "WhatsApp";
  href: string;
}

/**
 * The company's real profile links, for example
 * `{ name: "Instagram", href: "https://www.instagram.com/yourhandle" }`.
 * Icons appear in the footer and the links are published to search engines
 * as soon as you add them. Leave it empty until the profiles exist.
 */
const socials: Social[] = [];

export const siteConfig = {
  name: "Fly",
  title: "Fly - Private Jet Charter in Pakistan",
  description:
    "Charter a private jet from Karachi, Lahore, Islamabad and Peshawar. Fly saves you time and gives you comfort, privacy and a flexible schedule.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  locale: "en_PK",
  author: "Abid Hussain",
  phone: { display: "+92 21 3456 7890", href: "tel:+922134567890" },
  email: "info@flycharter.pk",
  address: {
    street: "Office 402, 4th Floor, Business Plaza, Block 5, Clifton",
    city: "Karachi",
    region: "Sindh",
    postalCode: "75600",
    country: "PK",
  },
  socials,
} as const;

export interface NavLink {
  label: string;
  href: string;
  /** Id of the home page section this link points to, used to highlight it while scrolling. */
  section?: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Flights", href: "/flights", section: "flights" },
  { label: "Fleet", href: "/fleet" },
  { label: "Contact", href: "/contact" },
];

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path}`;
}
