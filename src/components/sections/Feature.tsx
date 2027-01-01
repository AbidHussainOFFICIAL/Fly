import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const cards = [
  {
    title: ["Exclusive", "new offers"],
    image: "/images/feature-1.jpg",
    position: "object-[50%_8%]",
    href: "/flights",
  },
  {
    title: ["Join our", "cabin crew"],
    image: "/images/feature-2.jpg",
    position: "object-[50%_25%]",
    href: "/contact?topic=careers",
  },
];

export function Feature() {
  return (
    <section aria-label="feature" className="pb-[64px] md:pb-[100px]">
      <Container>
        <ul className="grid gap-[24px] sm:grid-cols-2 sm:gap-[24px] md:gap-[30px] lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-auto">
            <Reveal className="h-full">
              {/* The corner accent is a fixed 110px mark, always below the text. */}
              <div className="h-full bg-satin-sheen-gold bg-[url('/images/feature-card-bg-2.png')] bg-[length:110px_auto] bg-right-bottom bg-no-repeat p-[28px] text-phthalo-green-1 md:p-[44px] lg:p-[28px] xl:p-[40px]">
                <p className="text-fs-8 font-semibold tracking-[2px] uppercase">
                  Collect Miles
                </p>

                <h2 className="mt-[6px] text-fs-4 leading-[1.3] tracking-[-1px] text-balance sm:max-w-[18ch] lg:max-w-none">
                  Get discounts on your next flights with our card
                </h2>

                <p className="mt-[16px] mb-[28px] max-w-[34ch] leading-[1.7] font-medium">
                  Frequent flyers earn credits on every charter and redeem them
                  against future flights.
                </p>

                <Button href="/contact?topic=card" variant="offer">
                  Get Card
                </Button>
              </div>
            </Reveal>
          </li>

          {cards.map(({ title, image, position, href }, index) => (
            <li key={image}>
              <Reveal delay={(index + 1) * 0.1} className="h-full">
                <div className="group relative isolate flex aspect-square h-full flex-col justify-end overflow-hidden bg-phthalo-green-2 p-[24px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-vegas-gold md:p-[40px] lg:aspect-auto xl:p-[50px]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 370px, (min-width: 992px) 290px, (min-width: 768px) 330px, (min-width: 575px) 258px, calc(100vw - 30px)"
                    className={clsx(
                      "-z-20 object-cover transition-transform duration-300 ease-out group-hocus-within:scale-105",
                      position,
                    )}
                  />

                  {/* Darkens the lower part so the title stays readable. */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[image:var(--gradient-1)]"
                  />

                  <div className="flex items-end justify-between gap-[16px]">
                    <h3 className="text-[2.4rem] leading-[1.2] text-white md:text-fs-3">
                      <Link
                        href={href}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        <span>{title[0]}</span>
                        <span>{title[1]}</span>
                      </Link>
                    </h3>

                    <span
                      aria-hidden="true"
                      className="grid size-[46px] shrink-0 place-items-center rounded-circle bg-white text-[18px] text-phthalo-green-2 transition-colors duration-150 ease-out group-hocus-within:bg-satin-sheen-gold group-hocus-within:text-phthalo-green-1"
                    >
                      <IoArrowForward />
                    </span>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
