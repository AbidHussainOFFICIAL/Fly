"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useId, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { BookingConfirmation } from "@/components/forms/BookingConfirmation";
import { TripSummary } from "@/components/forms/TripSummary";
import { buttonClasses } from "@/components/ui/Button";
import { Field, fieldControlClasses } from "@/components/ui/Field";
import { airports } from "@/data/airports";
import { flights } from "@/data/flights";
import { simulateSubmit } from "@/lib/demo";
import { getFlightDate } from "@/lib/flight-dates";
import { todayISO } from "@/lib/format";
import { bookingSchema, type BookingValues } from "@/lib/schemas";

const passengerOptions = Array.from({ length: 12 }, (_, index) =>
  String(index + 1),
);

const emptyValues: BookingValues = {
  name: "",
  email: "",
  phone: "",
  from: "",
  to: "",
  date: "",
  passengers: "",
};

function GroupTitle({
  id,
  number,
  children,
}: {
  id: string;
  number: number;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mb-[20px] flex items-center gap-[12px] text-fs-5 font-bold text-white"
    >
      <span
        aria-hidden="true"
        className="grid size-[32px] shrink-0 place-items-center rounded-circle border border-satin-sheen-gold text-[1.4rem] text-satin-sheen-gold"
      >
        {number}
      </span>
      {children}
    </h2>
  );
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const flight = flights.find(
    (item) => item.slug === searchParams.get("flight"),
  );
  // A search result for an airport links here with ?from=CODE.
  const departure =
    airports.find((airport) => airport.code === searchParams.get("from"))
      ?.code ?? "";
  const [sentRequest, setSentRequest] = useState<BookingValues | null>(null);
  const tripTitleId = useId();
  const detailsTitleId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: flight
      ? {
          ...emptyValues,
          from: flight.from,
          to: flight.to,
          date: getFlightDate(flight),
          passengers: String(flight.passengers),
        }
      : { ...emptyValues, from: departure },
  });

  // Feeds the live trip summary as the form is filled in.
  const values = useWatch({ control });

  const onSubmit = async (submitted: BookingValues) => {
    await simulateSubmit();
    reset(emptyValues);
    setSentRequest(submitted);
  };

  const requestAnother = () => {
    setSentRequest(null);
    requestAnimationFrame(() => setFocus("from"));
  };

  const airportOptions = (placeholder: string) => (
    <>
      <option value="">{placeholder}</option>
      {airports.map(({ code, city, name }) => (
        <option key={code} value={code}>
          {city} ({code}) - {name}
        </option>
      ))}
    </>
  );

  if (sentRequest) {
    return (
      <BookingConfirmation request={sentRequest} onAnother={requestAnother} />
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-[40px] lg:grid-cols-[1fr_380px] lg:gap-x-[60px] lg:gap-y-[32px]"
    >
      <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1">
        <p className="mb-[28px] text-fs-8">All fields are required.</p>

        <div role="group" aria-labelledby={tripTitleId}>
          <GroupTitle id={tripTitleId} number={1}>
            Your trip
          </GroupTitle>

          <div className="grid gap-x-[20px] sm:grid-cols-2">
            <Field label="From" error={errors.from?.message}>
              {(control) => (
                <select
                  className={fieldControlClasses}
                  {...control}
                  {...register("from")}
                >
                  {airportOptions("Select departure airport")}
                </select>
              )}
            </Field>

            <Field label="To" error={errors.to?.message}>
              {(control) => (
                <select
                  className={fieldControlClasses}
                  {...control}
                  {...register("to")}
                >
                  {airportOptions("Select destination airport")}
                </select>
              )}
            </Field>

            <Field label="Travel date" error={errors.date?.message}>
              {(control) => (
                <input
                  type="date"
                  min={todayISO()}
                  className={fieldControlClasses}
                  {...control}
                  {...register("date")}
                />
              )}
            </Field>

            <Field label="Passengers" error={errors.passengers?.message}>
              {(control) => (
                <select
                  className={fieldControlClasses}
                  {...control}
                  {...register("passengers")}
                >
                  <option value="">Select passengers</option>
                  {passengerOptions.map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>

          <p className="text-fs-8">
            Availability and the final price are confirmed in your quote.
          </p>
        </div>

        <div
          role="group"
          aria-labelledby={detailsTitleId}
          className="mt-[40px]"
        >
          <GroupTitle id={detailsTitleId} number={2}>
            Your details
          </GroupTitle>

          <div className="grid gap-x-[20px] sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              {(control) => (
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  className={fieldControlClasses}
                  {...control}
                  {...register("name")}
                />
              )}
            </Field>

            <Field label="Phone" error={errors.phone?.message}>
              {(control) => (
                <input
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+92 300 1234567"
                  className={fieldControlClasses}
                  {...control}
                  {...register("phone")}
                />
              )}
            </Field>

            <Field
              label="Email"
              error={errors.email?.message}
              className="sm:col-span-2"
            >
              {(control) => (
                <input
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="name@example.com"
                  className={fieldControlClasses}
                  {...control}
                  {...register("email")}
                />
              )}
            </Field>
          </div>
        </div>
      </div>

      <div className="max-lg:order-3 lg:col-start-1 lg:row-start-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClasses(
            "primary",
            "disabled:opacity-70 max-sm:w-full max-sm:max-w-none max-sm:text-center",
          )}
        >
          {isSubmitting ? "Sending…" : "Request Booking"}
        </button>

        <p className="mt-[16px] text-fs-8">
          We&rsquo;ll only use your details to send your quote.
        </p>
      </div>
      {/* Beside the form on wide screens; a recap above the button on smaller ones.
          It comes last in the page order so Tab goes from the form to the button first. */}
      <div className="max-lg:order-2 lg:sticky lg:top-[110px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <TripSummary values={values} />
      </div>
    </form>
  );
}
