import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionSubtitle } from "@/components/ui/SectionSubtitle";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getAirport } from "@/data/airports";
import { flights } from "@/data/flights";
import { formatPrice } from "@/lib/format";

const beats = [
  { label: "Morning", text: "Leave Karachi after breakfast" },
  { label: "Midday", text: "Hold your meetings in Islamabad" },
  { label: "Evening", text: "Be home for dinner" },
];

/** The trip this section is about, read from the flight data. */
const route = flights.find((flight) => flight.slug === "karachi-islamabad");
const bookHref = route ? `/book?flight=${route.slug}` : "/book";

export function Offer() {
  return (
    <section aria-label="offer" className="lg:grid lg:grid-cols-2">
      <div className="bg-satin-sheen-gold px-[15px] py-[56px] md:py-[96px] xl:pe-[100px]">
        <Reveal className="px-[15px] sm:mx-auto sm:w-full sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:ms-auto xl:me-0 xl:max-w-[500px]">
          <SectionSubtitle tone="dark">Special Offer</SectionSubtitle>

          <SectionTitle tone="dark" className="text-balance">
            Turn two days of travel into one
          </SectionTitle>

          {/* A day in three beats: a rail with dots, vertical on phones and horizontal from 768px. */}
          <ol className="mt-[32px] grid gap-y-[22px] md:grid-cols-3 md:gap-x-[16px]">
            {beats.map(({ label, text }, index) => (
              <li key={label}>
                <Reveal
                  delay={0.1 + index * 0.08}
                  className="relative pl-[28px] md:pt-[30px] md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[4px] left-0 size-[10px] rounded-circle bg-phthalo-green-1 md:top-0"
                  />

                  {index < beats.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[20px] -bottom-[20px] left-[4.5px] w-px bg-phthalo-green-1/35 md:top-[4.5px] md:right-[-10px] md:bottom-auto md:left-[16px] md:h-px md:w-auto"
                    />
                  )}

                  <p className="text-[1.2rem] font-bold tracking-[2px] text-phthalo-green-1 uppercase">
                    {label}
                  </p>

                  <p className="mt-[2px] text-[1.5rem] leading-[1.4] font-medium text-phthalo-green-1">
                    {text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          {route && (
            <p className="mt-[32px] text-fs-8 text-phthalo-green-1">
              {getAirport(route.from).city} to {getAirport(route.to).city} from{" "}
              <strong className="font-bold whitespace-nowrap">
                {formatPrice(route.price)}
              </strong>{" "}
              one way
            </p>
          )}

          <div className="mt-[16px] flex flex-col gap-[18px] md:flex-row md:items-center md:gap-[28px]">
            <Button
              href={bookHref}
              variant="offer"
              className="max-md:w-full max-md:max-w-none max-md:py-[15px] max-md:text-center"
            >
              Book This Trip
            </Button>

            <Link
              href="/flights"
              className="text-fs-8 font-semibold tracking-[1px] text-phthalo-green-1 uppercase decoration-2 underline-offset-4 max-md:text-center hocus:underline"
            >
              See all routes →
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
        <Image
          src="/images/offer-banner.jpg"
          alt="Two business travellers working in a private jet cabin"
          fill
          sizes="(min-width: 992px) 50vw, 100vw"
          className="object-cover object-[20%_center]"
        />
      </div>
    </section>
  );
}
