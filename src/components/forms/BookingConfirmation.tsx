"use client";

import { useEffect, useRef } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { airports } from "@/data/airports";
import { formatDate } from "@/lib/format";
import type { BookingValues } from "@/lib/schemas";

interface BookingConfirmationProps {
  request: BookingValues;
  onAnother: () => void;
}

const labelClasses =
  "text-[1.1rem] font-bold tracking-[1.5px] text-morning-blue uppercase";

export function BookingConfirmation({
  request,
  onAnother,
}: BookingConfirmationProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Keyboard and screen reader users land on the confirmation.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  const from = airports.find((airport) => airport.code === request.from);
  const to = airports.find((airport) => airport.code === request.to);
  const firstName = request.name.trim().split(/\s+/)[0];
  const count = Number(request.passengers);

  const facts = [
    {
      label: "Route",
      value: `${from?.city} (${from?.code}) to ${to?.city} (${to?.code})`,
      wide: true,
    },
    {
      label: "Date",
      value: formatDate(request.date, {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    },
    {
      label: "Passengers",
      value: `${count} ${count === 1 ? "passenger" : "passengers"}`,
    },
    { label: "We will reply to", value: request.email, wide: true },
  ];

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="status"
      className="mx-auto max-w-[720px] scroll-mt-[120px] border border-phthalo-green-2 bg-phthalo-green-3 p-[28px] outline-none md:p-[48px]"
    >
      <IoCheckmarkCircle
        aria-hidden="true"
        className="text-[44px] text-satin-sheen-gold"
      />

      <h2 className="mt-[16px] text-fs-3 leading-[1.2] text-white">
        Request received
      </h2>

      <p className="mt-[12px]">
        Thank you, {firstName}. We have received your request and will contact
        you shortly with a quote.
      </p>

      <dl className="mt-[28px] grid gap-x-[20px] gap-y-[18px] border-t border-dashed border-morning-blue/25 pt-[28px] sm:grid-cols-2">
        {facts.map(({ label, value, wide }) => (
          <div key={label} className={wide ? "sm:col-span-2" : undefined}>
            <dt className={labelClasses}>{label}</dt>
            <dd className="mt-[2px] text-[1.6rem] font-semibold break-words text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-[32px] flex flex-col gap-[18px] sm:flex-row sm:items-center sm:gap-[28px]">
        <Button
          href="/"
          variant="primary"
          className="max-sm:w-full max-sm:max-w-none max-sm:text-center"
        >
          Back To Home
        </Button>

        <button
          type="button"
          onClick={onAnother}
          className="text-fs-8 font-semibold tracking-[1px] text-white uppercase underline decoration-2 underline-offset-4 max-sm:text-center hocus:no-underline"
        >
          Request another flight
        </button>
      </div>
    </div>
  );
}
