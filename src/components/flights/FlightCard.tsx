import Link from "next/link";
import { IoAirplane } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { getAirport } from "@/data/airports";
import type { Flight } from "@/data/flights";
import { getFlightDate } from "@/lib/flight-dates";
import { formatDate, formatPrice } from "@/lib/format";

interface FlightCardProps {
  flight: Flight;
  /** Use 2 when no other heading sits between the page title and the cards. */
  headingLevel?: 2 | 3;
}

const labelClasses =
  "text-[1.1rem] font-bold tracking-[1.5px] text-morning-blue uppercase";

export function FlightCard({ flight, headingLevel = 3 }: FlightCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const from = getAirport(flight.from);
  const to = getAirport(flight.to);
  const date = getFlightDate(flight);
  const href = `/book?flight=${flight.slug}`;

  const facts = [
    {
      label: "Date",
      value: (
        <time dateTime={date}>
          {formatDate(date, {
            weekday: "short",
            day: "numeric",
            month: "short",
          })}
        </time>
      ),
    },
    { label: "Passengers", value: `Up to ${flight.passengers}` },
    { label: "Departs", value: flight.departure },
    { label: "Arrives", value: flight.arrival },
    { label: "Aircraft", value: flight.aircraft, wide: true },
  ];

  return (
    <article
      id={flight.slug}
      className="relative flex h-full flex-col border border-phthalo-green-2 bg-phthalo-green-3 p-[24px] transition-[translate,border-color] duration-200 ease-out md:p-[28px] hocus-within:-translate-y-[4px] hocus-within:border-satin-sheen-gold"
    >
      <Heading className="sr-only">
        {from.city} to {to.city}
      </Heading>

      {/* The route: airport codes joined by a dotted line and a plane. */}
      <div
        aria-hidden="true"
        className="flex items-start justify-between gap-[12px]"
      >
        <div>
          <p className="text-[3.2rem] leading-none font-bold tracking-[1px] text-white">
            {from.code}
          </p>
          <p className="mt-[8px] text-fs-8">{from.city}</p>
        </div>

        <div className="relative mt-[16px] min-w-[24px] flex-1">
          <div className="border-t border-dashed border-satin-sheen-gold/60" />

          <IoAirplane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-phthalo-green-3 px-[6px] text-[26px] text-satin-sheen-gold" />
        </div>

        <div className="text-right">
          <p className="text-[3.2rem] leading-none font-bold tracking-[1px] text-white">
            {to.code}
          </p>
          <p className="mt-[8px] text-fs-8">{to.city}</p>
        </div>
      </div>

      {/* A boarding-pass style tear line with a notch at each edge. */}
      <div
        aria-hidden="true"
        className="relative -mx-[24px] my-[22px] border-t border-dashed border-morning-blue/25 md:-mx-[28px]"
      >
        <span className="absolute top-0 left-0 size-[16px] -translate-x-1/2 -translate-y-1/2 rounded-circle bg-phthalo-green-1" />
        <span className="absolute top-0 right-0 size-[16px] translate-x-1/2 -translate-y-1/2 rounded-circle bg-phthalo-green-1" />
      </div>

      <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[18px]">
        {facts.map(({ label, value, wide }) => (
          <div key={label} className={wide ? "col-span-2" : undefined}>
            <dt className={labelClasses}>{label}</dt>

            <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto pt-[24px]">
        <p className={labelClasses}>One way from</p>

        <p className="mt-[2px] mb-[16px] text-[2.6rem] leading-[1.2] font-bold text-satin-sheen-gold">
          {formatPrice(flight.price)}
        </p>

        <div className="[&>a]:relative [&>a]:z-[2] [&>a]:block [&>a]:w-full [&>a]:max-w-none [&>a]:text-center">
          <Button href={href} variant="primary" size="compact">
            Book Now
            <span className="sr-only">
              {" "}
              {from.city} to {to.city}
            </span>
          </Button>
        </div>
      </div>

      {/* Makes the whole card clickable. Hidden from screen readers and skipped
          by Tab, so the Book button stays the only link for them. */}
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-[1]"
      />
    </article>
  );
}
