"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ContactConfirmation } from "@/components/forms/ContactConfirmation";
import { buttonClasses } from "@/components/ui/Button";
import { Field, fieldControlClasses } from "@/components/ui/Field";
import { contactTopics, isContactTopic } from "@/data/contact";
import { simulateSubmit } from "@/lib/demo";
import { contactSchema, type ContactValues } from "@/lib/schemas";

const emptyValues: ContactValues = {
  topic: "general",
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [sentMessage, setSentMessage] = useState<ContactValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyValues,
  });

  const topic = useWatch({ control, name: "topic" });
  const placeholder =
    contactTopics.find((item) => item.value === topic)?.placeholder ??
    "How can we help?";

  // A link such as /contact?topic=careers pre-selects its topic. This runs after
  // the page loads, so the form itself stays in the static page.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");

    if (requested && isContactTopic(requested)) setValue("topic", requested);
  }, [setValue]);

  const onSubmit = async (submitted: ContactValues) => {
    await simulateSubmit();
    reset(emptyValues);
    setSentMessage(submitted);
  };

  const sendAnother = () => {
    setSentMessage(null);
    requestAnimationFrame(() => setFocus("name"));
  };

  if (sentMessage) {
    return (
      <ContactConfirmation request={sentMessage} onAnother={sendAnother} />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <h2 className="mb-[8px] text-fs-4 leading-[1.3] text-white">
        Send a message
      </h2>

      <p className="mb-[28px] text-fs-8">Phone is optional.</p>

      <div className="grid gap-x-[20px] sm:grid-cols-2">
        <Field label="Topic" className="sm:col-span-2">
          {(control) => (
            <select
              className={fieldControlClasses}
              {...control}
              {...register("topic")}
            >
              {contactTopics.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>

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

        <Field label="Phone (optional)" error={errors.phone?.message}>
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

        <Field
          label="Message"
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          {(control) => (
            <textarea
              rows={6}
              placeholder={placeholder}
              className={clsx(fieldControlClasses, "min-h-[168px] resize-y")}
              {...control}
              {...register("message")}
            />
          )}
        </Field>
      </div>

      <div className="mt-[12px]">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClasses(
            "primary",
            "disabled:opacity-70 max-sm:w-full max-sm:max-w-none max-sm:text-center",
          )}
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </button>

        <p className="mt-[16px] text-fs-8">
          We&rsquo;ll only use your details to reply to you.
        </p>
      </div>
    </form>
  );
}
