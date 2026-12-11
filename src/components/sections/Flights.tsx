import { FlightCard } from "@/components/flights/FlightCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionSubtitle } from "@/components/ui/SectionSubtitle";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { flights } from "@/data/flights";

/** The first two routes in the data file are the ones shown on the home page. */
const featuredFlights = flights.slice(0, 2);

export function Flights() {
  return (
    <section
      id="flights"
      aria-label="private flight"
      className="py-[64px] md:py-[100px]"
    >
      <Container>
        <ul className="grid gap-[24px] md:grid-cols-2 md:gap-[30px] xl:grid-cols-3">
          <li className="md:col-span-2 xl:col-auto">
            <Reveal className="lg:max-w-[70%] xl:max-w-none">
              <SectionSubtitle>Private Flights</SectionSubtitle>

              <SectionTitle className="text-balance">
                Popular routes, ready to book
              </SectionTitle>

              <p className="mt-[24px] leading-[1.85] xl:mb-[30px]">
                Popular routes between Karachi, Lahore, Islamabad and Dubai.
                Prices are one-way starting prices and depend on the aircraft
                and date.
              </p>

              {/* Beside the text on wide screens; below the cards on smaller ones. */}
              <div className="max-xl:hidden">
                <Button href="/flights" variant="secondary">
                  View All Routes
                </Button>
              </div>
            </Reveal>
          </li>

          {featuredFlights.map((flight, index) => (
            <li key={flight.slug}>
              <Reveal delay={(index + 1) * 0.1} className="h-full">
                <FlightCard flight={flight} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-[32px] xl:hidden">
          <Button
            href="/flights"
            variant="secondary"
            className="max-md:w-full max-md:max-w-none max-md:py-[15px] max-md:text-center"
          >
            View All Routes
          </Button>
        </div>
      </Container>
    </section>
  );
}
