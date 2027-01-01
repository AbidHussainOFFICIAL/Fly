import { z } from "zod";
import { topicValues } from "@/data/contact";
import { todayISO } from "@/lib/format";

const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
const phoneMessage = "Enter a valid phone number.";

const name = z.string().trim().min(2, "Enter your name.");
const email = z.email("Enter a valid email address.");

export const newsletterSchema = z.object({ email });

export const contactSchema = z.object({
  topic: z.enum(topicValues),
  name,
  email,
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || phonePattern.test(value), phoneMessage),
  message: z.string().trim().min(10, "Write at least 10 characters."),
});

export const bookingSchema = z
  .object({
    name,
    email,
    phone: z.string().trim().regex(phonePattern, phoneMessage),
    from: z.string().min(1, "Choose a departure airport."),
    to: z.string().min(1, "Choose a destination airport."),
    date: z
      .string()
      .min(1, "Choose a travel date.")
      .refine((value) => value >= todayISO(), "Choose a future date."),
    passengers: z.string().min(1, "Choose the number of passengers."),
  })
  .refine((values) => values.from === "" || values.from !== values.to, {
    path: ["to"],
    message: "Choose a different destination.",
  });

export type NewsletterValues = z.infer<typeof newsletterSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export type BookingValues = z.infer<typeof bookingSchema>;
