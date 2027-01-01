"use client";

import { useEffect, useRef } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Button } from "@/components/ui/Button";
import { contactTopics } from "@/data/contact";
import type { ContactValues } from "@/lib/schemas";

interface ContactConfirmationProps {
  request: ContactValues;
  onAnother: () => void;
}

const labelClasses =
  "text-[1.1rem] font-bold tracking-[1.5px] text-morning-blue uppercase";

export function ContactConfirmation({
  request,
  onAnother,
}: ContactConfirmationProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Keyboard and screen reader users land on the confirmation.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  const topic = contactTopics.find((item) => item.value === request.topic);
  const firstName = request.name.trim().split(/\s+/)[0];

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="status"
      className="scroll-mt-[120px] border border-phthalo-green-2 bg-phthalo-green-3 p-[28px] outline-none md:p-[40px]"
    >
      <IoCheckmarkCircle
        aria-hidden="true"
        className="text-[44px] text-satin-sheen-gold"
      />

      <h2 className="mt-[16px] text-fs-3 leading-[1.2] text-white">
        Message sent
      </h2>

      <p className="mt-[12px]">
        Thank you, {firstName}. We have received your message and will reply
        shortly.
      </p>

      <dl className="mt-[28px] grid gap-y-[18px] border-t border-dashed border-morning-blue/25 pt-[28px]">
        <div>
          <dt className={labelClasses}>Topic</dt>
          <dd className="mt-[2px] text-[1.6rem] font-semibold text-white">
            {topic?.label}
          </dd>
        </div>

        <div>
          <dt className={labelClasses}>We will reply to</dt>
          <dd className="mt-[2px] text-[1.6rem] font-semibold break-words text-white">
            {request.email}
          </dd>
        </div>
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
          Send another message
        </button>
      </div>
    </div>
  );
}
