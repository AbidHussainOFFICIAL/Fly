import Image from "next/image";
import Link from "next/link";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionSubtitle } from "@/components/ui/SectionSubtitle";
import { SectionTitle } from "@/components/ui/SectionTitle";

const highlights = [
  "Departures from Karachi, Lahore, Islamabad and Peshawar.",
  "A dedicated flight coordinator for every charter.",
];

export function About() {
  return (
    <section id="about" aria-label="about" className="py-[64px] md:py-[100px]">
      {/* Text comes first in the page order; from 1200px up the photo moves to the left. */}
      <div className="grid gap-[48px] px-[15px] sm:mx-auto sm:w-full sm:max-w-[540px] md:max-w-[600px] xl:max-w-[1200px] xl:grid-cols-[455px_1fr] xl:items-center xl:gap-[100px]">
        <Reveal className="xl:col-start-2 xl:row-start-1">
          <SectionSubtitle>Get To Know Us</SectionSubtitle>

          <SectionTitle className="text-balance">
            Private flights, personally handled
          </SectionTitle>

          <p className="mt-[24px] max-w-[52ch] text-[1.6rem] leading-[1.7] md:text-[1.7rem]">
            Fly connects Pakistan&rsquo;s major cities with on-demand private
            charters. Skip the queues, board minutes before departure and fly on
            your own schedule.
          </p>

          <ul className="mt-[28px] space-y-[14px]">
            {highlights.map((text) => (
              <li key={text} className="flex items-start gap-[14px]">
                <IoCheckmarkCircleOutline
                  aria-hidden="true"
                  className="mt-[1px] shrink-0 text-[22px] text-satin-sheen-gold md:mt-[2px]"
                />

                <p className="text-[1.6rem] leading-[1.5] font-semibold text-white md:text-[1.7rem]">
                  {text}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-[36px] flex flex-col gap-[18px] md:flex-row md:items-center md:gap-[28px]">
            <Button
              href="/book"
              variant="primary"
              className="max-md:w-full max-md:max-w-none max-md:py-[15px] max-md:text-center"
            >
              Book Now
            </Button>

            <Link
              href="/fleet"
              className="text-fs-8 font-semibold tracking-[1px] text-white uppercase transition-fast max-md:text-center hocus:text-vegas-gold"
            >
              Meet our fleet →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="xl:col-start-1 xl:row-start-1">
          <div className="relative">
            {/* A thin gold frame, offset behind the photo. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-[10px] translate-y-[10px] border-[1.5px] border-satin-sheen-gold xl:translate-x-[20px] xl:translate-y-[20px]"
            />

            <figure className="relative aspect-[4/3] overflow-hidden bg-light-gray xl:aspect-[470/550]">
              <Image
                src="/images/about-banner.jpg"
                width={470}
                height={550}
                sizes="(min-width: 1200px) 455px, (min-width: 768px) 540px, calc(100vw - 30px)"
                alt="Two cabin crew members in uniform standing beside an aircraft"
                className="h-full w-full object-cover object-[50%_45%]"
              />
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}