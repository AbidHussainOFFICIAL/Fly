import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Each line rises into place a moment after the one before it. */
const enter = (index: number) => ({ animationDelay: `${index * 60}ms` });

export function Hero() {
  return (
    <section
      id="home"
      aria-label="home"
      className="relative z-[1] min-h-(--hero-h) overflow-x-clip bg-phthalo-green-2 pt-(--hero-pad) text-center text-white"
    >
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover opacity-25 mix-blend-luminosity"
      />

      {/* Darkens the top for the header and the bottom edge for the seam. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsla(143,54%,9%,0.75)_0%,hsla(143,54%,9%,0.1)_35%,hsla(144,51%,15%,0.6)_100%)]"
      />

      <Container className="relative z-[2]">
        <p
          className="animate-rise-in [font-size:var(--hero-sub-h)] leading-none font-medium"
          style={enter(0)}
        >
          Save time and fly with comfort
        </p>

        <h1
          className="mt-(--hero-gap-1) animate-rise-in pl-[0.06em] [font-size:var(--hero-h1)] [line-height:var(--hero-lh)] font-bold tracking-[0.08em] uppercase md:tracking-[0.1em]"
          style={enter(1)}
        >
          <span className="block">Luxury Jet</span>{" "}
          <span className="block">Flights</span>
        </h1>

        <div
          className="mt-(--hero-gap-2) flex animate-rise-in flex-col items-center gap-[12px] md:flex-row md:justify-center md:gap-[10px]"
          style={enter(2)}
        >
          <Button
            href="/book"
            size="compact"
            className="max-md:w-full max-md:max-w-none max-md:text-center md:w-[220px] md:max-w-none md:text-center"
          >
            Book Now
          </Button>

          <Button
            href="/flights"
            variant="secondary"
            size="compact"
            className="hidden md:block md:w-[220px] md:max-w-none md:text-center"
          >
            View Routes
          </Button>

          <Link
            href="/flights"
            className="text-fs-8 font-semibold tracking-[1px] text-white uppercase transition-fast md:hidden hocus:text-vegas-gold"
          >
            View routes →
          </Link>
        </div>
      </Container>

      <Image
        src="/images/hero-banner.png"
        width={1474}
        height={426}
        alt="Passenger jet seen from the front"
        preload
        sizes="(min-width: 1474px) 1474px, 1100px"
        className="absolute bottom-0 left-1/2 z-[1] h-auto w-(--plane-w) max-w-none [transform:translate(-50%,40%)] animate-fly-move"
      />
    </section>
  );
}
