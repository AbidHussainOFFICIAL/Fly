import { IoAirplane } from "react-icons/io5";
import { airports } from "@/data/airports";
import { flights } from "@/data/flights";
import { formatDate, formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import type { BookingValues } from "@/lib/schemas";

type TripValues = Pick<BookingValues, "from" | "to" | "date" | "passengers">;

const labelClasses =
  "text-[1.1rem] font-bold tracking-[1.5px] text-morning-blue uppercase";
const codeClasses = "text-[3.2rem] leading-none font-bold tracking-[1px]";
const steps = [
  "You send the request",
  "We reply with a quote",
  "You confirm and fly",
];

/** The sample flight that matches a route, if there is one. */
export function findSampleFlight(from: string, to: string) {
  return flights.find((flight) => flight.from === from && flight.to === to);
}

export function TripSummary({ values }: { values: Partial<TripValues> }) {
  const { from: fromCode = "", to: toCode = "", date: dateValue = "" } = values;
  const from = airports.find((airport) => airport.code === fromCode);
  const to = airports.find((airport) => airport.code === toCode);
  const flight = findSampleFlight(fromCode, toCode);
  const count = Number(values.passengers);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(dateValue)
    ? formatDate(dateValue, {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const note =
    flight && count > flight.passengers
      ? `This aircraft seats up to ${flight.passengers}. For more, we'll quote a larger aircraft.`
      : "";

  return (
    <aside
      aria-label="Trip summary"
      className="border border-phthalo-green-2 bg-phthalo-green-3 p-[24px] md:p-[28px]"
    >
      <h2 className={labelClasses}>Trip summary</h2>

      <div className="mt-[18px] flex items-start justify-between gap-[12px]">
        <div>
          <p
            className={`${codeClasses} ${from ? "text-white" : "text-morning-blue"}`}
          >
            {from?.code ?? "---"}
          </p>
          <p className="mt-[8px] text-fs-8">{from?.city ?? "Choose airport"}</p>
        </div>

        <div
          aria-hidden="true"
          className="relative mt-[16px] min-w-[24px] flex-1"
        >
          <div className="border-t border-dashed border-satin-sheen-gold/60" />

          <IoAirplane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-phthalo-green-3 px-[6px] text-[26px] text-satin-sheen-gold" />
        </div>

        <div className="text-right">
          <p
            className={`${codeClasses} ${to ? "text-white" : "text-morning-blue"}`}
          >
            {to?.code ?? "---"}
          </p>
          <p className="mt-[8px] text-fs-8">{to?.city ?? "Choose airport"}</p>
        </div>
      </div>

      <Tear />

      <dl className="grid grid-cols-2 gap-x-[16px] gap-y-[18px]">
        <div>
          <dt className={labelClasses}>Date</dt>
          <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
            {date ?? <span className="text-morning-blue">Choose a date</span>}
          </dd>
        </div>

        <div>
          <dt className={labelClasses}>Passengers</dt>
          <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
            {count > 0 ? (
              `${count} ${count === 1 ? "passenger" : "passengers"}`
            ) : (
              <span className="text-morning-blue">Choose passengers</span>
            )}
          </dd>
        </div>

        {flight ? (
          <>
            <div className="col-span-2">
              <dt className={labelClasses}>Aircraft</dt>
              <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
                {flight.aircraft}
              </dd>
            </div>

            <div className="col-span-2">
              <dt className={labelClasses}>One way from</dt>
              <dd className="mt-[2px] text-[2.6rem] leading-[1.2] font-bold text-satin-sheen-gold">
                {formatPrice(flight.price)}
              </dd>
            </div>
          </>
        ) : (
          <div className="col-span-2">
            <dt className={labelClasses}>Price</dt>
            <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
              Confirmed in your quote
            </dd>
          </div>
        )}
      </dl>

      <div
        role="status"
        className={
          note ? "mt-[16px] text-fs-8 text-satin-sheen-gold" : "sr-only"
        }
      >
        {note}
      </div>

      {/* The steps are for tablets and up; phones get the shorter recap. */}
      <div className="max-md:hidden">
        <Tear />

        <h3 className={labelClasses}>What happens next</h3>

        <ol className="mt-[14px] space-y-[12px]">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-[12px] text-[1.5rem] text-white"
            >
              <span
                aria-hidden="true"
                className="grid size-[26px] shrink-0 place-items-center rounded-circle border border-satin-sheen-gold text-[1.2rem] font-bold text-satin-sheen-gold"
              >
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-[22px] text-fs-8">
        Prefer to talk?{" "}
        <a
          href={siteConfig.phone.href}
          className="font-semibold text-satin-sheen-gold underline underline-offset-4 hocus:no-underline"
        >
          {siteConfig.phone.display}
        </a>
      </p>
    </aside>
  );
}

/** A boarding-pass style tear line with a notch at each edge. */
function Tear() {
  return (
    <div
      aria-hidden="true"
      className="relative -mx-[24px] my-[22px] border-t border-dashed border-morning-blue/25 md:-mx-[28px]"
    >
      <span className="absolute top-0 left-0 size-[16px] -translate-x-1/2 -translate-y-1/2 rounded-circle bg-phthalo-green-1" />
      <span className="absolute top-0 right-0 size-[16px] translate-x-1/2 -translate-y-1/2 rounded-circle bg-phthalo-green-1" />
    </div>
  );
}
