import type { IconType } from "react-icons";
import Link from "next/link";
import {
  IoBusinessOutline,
  IoCalendarOutline,
  IoDiamondOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { services, type Service as ServiceItem } from "@/data/services";

const icons: Record<ServiceItem["id"], IconType> = {
  comfort: IoDiamondOutline,
  safety: IoShieldCheckmarkOutline,
  schedule: IoCalendarOutline,
  airports: IoBusinessOutline,
};

export function Service() {
  return (
    <section
      id="services"
      aria-label="services"
      className="bg-satin-sheen-gold pb-[80px] md:pb-[100px]"
      // Clears the part of the airplane that hangs below the seam.
      style={{ paddingTop: "calc(var(--plane-h) * 0.4 + 20px)" }}
    >
      <Container>
        <h2 className="sr-only">Our services</h2>

        <ul className="grid gap-[12px] md:grid-cols-2 md:gap-[30px] xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.id];

            return (
              <li key={service.id}>
                <Reveal delay={index * 0.1} className="h-full">
                  <div className="group relative flex h-full items-center gap-[16px] border-[1.5px] border-phthalo-green-2/50 p-[16px] transition-[translate,background-color,border-color] duration-200 ease-out has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-phthalo-green-1 md:flex-col md:items-start md:gap-0 md:p-[35px] hocus-within:-translate-y-[4px] hocus-within:border-phthalo-green-2 hocus-within:bg-phthalo-green-2">
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 icon-stroke-20 text-[36px] text-phthalo-green-2 transition-colors duration-150 ease-out md:mb-[20px] md:text-[45px] group-hocus-within:text-satin-sheen-gold"
                    />

                    <div>
                      <h3 className="text-[1.6rem] font-bold text-phthalo-green-1 uppercase md:text-fs-6">
                        <Link
                          href={service.href}
                          className="transition-colors duration-150 ease-out after:absolute after:inset-0 focus-visible:outline-none group-hocus-within:text-white"
                        >
                          {service.title}
                        </Link>
                      </h3>

                      <p className="mt-[4px] text-fs-8 text-phthalo-green-1 transition-colors duration-150 ease-out md:mt-[8px] group-hocus-within:text-white/80">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
