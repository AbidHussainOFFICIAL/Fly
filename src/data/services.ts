import { airports } from "@/data/airports";

export interface Service {
  id: "comfort" | "safety" | "schedule" | "airports";
  title: string;
  /** One short line under the title. */
  summary: string;
  href: string;
}

export const services: Service[] = [
  {
    id: "comfort",
    title: "Luxury & Comfort",
    summary: "Spacious cabins, fresh meals",
    href: "/fleet",
  },
  {
    id: "safety",
    title: "Safe & Secure",
    summary: "Licensed, trained crews",
    href: "/faq#safety",
  },
  {
    id: "schedule",
    title: "Personal Schedule",
    summary: "Fly when it suits you",
    href: "/book",
  },
  {
    id: "airports",
    title: "Many Airports",
    summary: `${airports.length} airports, one coordinator`,
    href: "/flights",
  },
];
