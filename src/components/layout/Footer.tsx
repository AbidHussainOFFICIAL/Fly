import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { IoCall, IoLocation, IoMail } from "react-icons/io5";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig, type Social } from "@/lib/site";

const linkColumns = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/#services" },
      { label: "About", href: "/#about" },
      { label: "Flights", href: "/flights" },
      { label: "Fleet", href: "/fleet" },
      { label: "Book a Flight", href: "/book" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "News & Press", href: "/news" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

const socialIcons: Record<Social["name"], IconType> = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  WhatsApp: FaWhatsapp,
};

const listTitleClasses = "mb-[10px] text-fs-6 font-bold text-white";
const linkClasses =
  "inline-block py-[8px] text-[1.5rem] text-white/80 underline-offset-4 transition-fast hocus:text-white hocus:underline md:py-[6px]";
const contactItemClasses = "flex items-start gap-[12px]";
const contactIconClasses = "mt-[11px] shrink-0 text-satin-sheen-gold";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.address.street}, ${siteConfig.address.city}`,
)}`;

export function Footer() {
  return (
    <footer className="bg-phthalo-green-2 bg-[url('/images/footer-bg.png')] [background-position:center_85%] bg-no-repeat">
      <Container>
        <div className="grid grid-cols-2 gap-x-[24px] gap-y-[40px] pt-[64px] pb-[48px] md:grid-cols-3 md:gap-x-[30px] md:pt-[80px] lg:grid-cols-[1.6fr_1fr_1fr_1.5fr]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo />

            <p className="mt-[20px] max-w-[30ch] text-fs-5 font-medium text-balance text-white">
              Private jet charters across Pakistan and to Dubai, planned around
              your day.
            </p>
          </div>

          {linkColumns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className={listTitleClasses}>{title}</h2>

              <ul>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className={linkClasses}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h2 className={listTitleClasses}>Contact</h2>

            <ul>
              <li className={contactItemClasses}>
                <IoCall aria-hidden="true" className={contactIconClasses} />

                <a href={siteConfig.phone.href} className={linkClasses}>
                  {siteConfig.phone.display}
                </a>
              </li>

              <li className={contactItemClasses}>
                <IoMail aria-hidden="true" className={contactIconClasses} />

                <a href={`mailto:${siteConfig.email}`} className={linkClasses}>
                  {siteConfig.email}
                </a>
              </li>

              <li className={contactItemClasses}>
                <IoLocation aria-hidden="true" className={contactIconClasses} />

                <address className="not-italic">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClasses}
                  >
                    {siteConfig.address.street}, {siteConfig.address.city}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-[16px] border-t border-white/10 py-[28px] md:flex-row md:items-center md:justify-between">
          <p className="pe-[84px] text-[1.4rem] text-white/80 md:pe-0">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Designed and
            built by {siteConfig.author}.
          </p>

          {siteConfig.socials.length > 0 && (
            <ul className="flex gap-[10px]">
              {siteConfig.socials.map(({ name, href }) => {
                const Icon = socialIcons[name];

                return (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} (opens in a new tab)`}
                      className="grid size-[44px] place-items-center rounded-circle bg-british-racing-green text-[18px] text-white transition-fast hocus:bg-white hocus:text-phthalo-green-2"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Container>
    </footer>
  );
}
