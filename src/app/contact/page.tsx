import Link from "next/link";
import type { IconType } from "react-icons";
import { IoCall, IoLocation, IoMail } from "react-icons/io5";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { contactPageJsonLd } from "@/lib/structured-data";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Contact Fly to plan a private jet charter from Karachi, Lahore, Islamabad or Peshawar. Our team replies with a quote.",
  path: "/contact",
});

const { street, city, postalCode } = siteConfig.address;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${street}, ${city}`,
)}`;

interface ContactCard {
  icon: IconType;
  label: string;
  value: string;
  detail: string;
  href: string;
  external?: boolean;
}

const cards: ContactCard[] = [
  {
    icon: IoCall,
    label: "Call us",
    value: siteConfig.phone.display,
    detail: "Our team is available 24 hours a day, 7 days a week.",
    href: siteConfig.phone.href,
  },
  {
    icon: IoMail,
    label: "Email us",
    value: siteConfig.email,
    detail: "Send us your plans and we will reply with a quote.",
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: IoLocation,
    label: "Visit our office",
    value: `${street}, ${city} ${postalCode}`,
    detail: "Get directions",
    href: mapsUrl,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />

      <PageHeader
        title="Contact Us"
        description="Tell us where you want to fly and our team will reply with a quote."
      />

      <section aria-label="contact" className="py-[48px] md:py-[72px]">
        <Container className="grid gap-[40px] lg:grid-cols-[400px_1fr] lg:gap-[60px]">
          <div className="lg:sticky lg:top-[110px] lg:self-start">
            <Reveal>
              <h2 className="mb-[24px] text-fs-4 leading-[1.3] text-white">
                Talk to us
              </h2>

              <ul className="space-y-[16px]">
                {cards.map(
                  ({ icon: Icon, label, value, detail, href, external }) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="flex items-start gap-[16px] border border-phthalo-green-2 bg-phthalo-green-3 p-[20px] transition-[translate,border-color] duration-200 ease-out hocus:-translate-y-[4px] hocus:border-satin-sheen-gold"
                      >
                        <span
                          aria-hidden="true"
                          className="grid size-[44px] shrink-0 place-items-center rounded-circle border border-satin-sheen-gold text-[20px] text-satin-sheen-gold"
                        >
                          <Icon />
                        </span>

                        <span>
                          <span className="text-[1.1rem] font-bold tracking-[1.5px] text-morning-blue uppercase">
                            {label}
                          </span>

                          <span className="mt-[2px] text-[1.7rem] leading-[1.35] font-semibold break-words text-white">
                            {value}
                          </span>

                          <span className="mt-[4px] text-fs-8">
                            {detail}
                            {external && (
                              <span className="sr-only">
                                {" "}
                                (opens in a new tab)
                              </span>
                            )}
                          </span>
                        </span>
                      </a>
                    </li>
                  ),
                )}
              </ul>

              <p className="mt-[28px] text-fs-8">
                Booking a flight?{" "}
                <Link
                  href="/book"
                  className="font-semibold text-satin-sheen-gold underline underline-offset-4 hocus:no-underline"
                >
                  Use the booking form
                </Link>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
