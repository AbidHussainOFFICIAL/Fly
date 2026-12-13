"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { IoAirplane, IoAlertCircle, IoCheckmarkCircle } from "react-icons/io5";
import { buttonClasses } from "@/components/ui/Button";
import { simulateSubmit } from "@/lib/demo";
import { newsletterSchema, type NewsletterValues } from "@/lib/schemas";

export function NewsletterForm() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const messageId = useId();
  const hintId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const error = errors.email?.message;

  // Keyboard and screen reader users land on the confirmation, not on nothing.
  useEffect(() => {
    if (isSubscribed) panelRef.current?.focus();
  }, [isSubscribed]);

  const onSubmit = async () => {
    await simulateSubmit();
    reset();
    setIsSubscribed(true);
  };

  const changeEmail = () => {
    setIsSubscribed(false);
    requestAnimationFrame(() => setFocus("email"));
  };

  return (
    <div>
      {/* The form and the confirmation share the same height, so nothing jumps. */}
      <div role="status">
        {isSubscribed && (
          <div
            ref={panelRef}
            tabIndex={-1}
            className="flex min-h-[124px] items-center gap-[14px] rounded-[28px] bg-white px-[28px] py-[14px] outline-none sm:min-h-[72px] sm:rounded-pill sm:py-[10px]"
          >
            <IoCheckmarkCircle
              aria-hidden="true"
              className="shrink-0 text-[30px] text-phthalo-green-2"
            />

            <div>
              <p className="text-[1.8rem] leading-[1.3] font-bold text-phthalo-green-1">
                Thanks, you&rsquo;re on the list.
              </p>

              <p className="mt-[2px] text-fs-8 text-phthalo-green-1">
                We&rsquo;ll email you about the next route or offer.
              </p>
            </div>
          </div>
        )}
      </div>

      {!isSubscribed && (
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[12px] sm:flex-row sm:items-center sm:gap-[10px] sm:rounded-pill sm:bg-white sm:p-[10px] sm:has-[input:focus-visible]:outline-3 sm:has-[input:focus-visible]:outline-offset-3 sm:has-[input:focus-visible]:outline-phthalo-green-1"
        >
          <div className="rounded-pill bg-white max-sm:has-[input:focus-visible]:outline-3 max-sm:has-[input:focus-visible]:outline-offset-3 max-sm:has-[input:focus-visible]:outline-phthalo-green-1 sm:flex-1">
            <input
              type="email"
              inputMode="email"
              placeholder="Enter email address"
              aria-label="Email address"
              autoComplete="email"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? messageId : hintId}
              className="block h-[56px] w-full rounded-pill bg-transparent px-[28px] text-[1.6rem] text-black outline-none placeholder:text-[#757575] sm:h-[52px] sm:ps-[18px]"
              {...register("email")}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonClasses(
              "newsletter",
              "h-[56px] justify-center disabled:opacity-70 max-sm:w-full max-sm:max-w-none sm:h-[52px] sm:shrink-0",
            )}
          >
            {isSubmitting ? "Subscribing…" : "Subscribe"}
            <IoAirplane aria-hidden="true" />
          </button>
        </form>
      )}

      <div className="mt-[14px] min-h-[22px] text-fs-8 text-phthalo-green-1">
        {isSubscribed ? (
          <button
            type="button"
            onClick={changeEmail}
            className="font-semibold underline underline-offset-4 hocus:no-underline"
          >
            Use a different email
          </button>
        ) : (
          <>
            <p
              id={messageId}
              role="alert"
              className={
                error ? "flex items-center gap-[8px] font-semibold" : "sr-only"
              }
            >
              {error && (
                <IoAlertCircle
                  aria-hidden="true"
                  className="shrink-0 text-[18px]"
                />
              )}
              {error}
            </p>

            {!error && (
              <p id={hintId}>We only email about new routes and offers.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
