import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionSubtitle } from "@/components/ui/SectionSubtitle";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Newsletter() {
  return (
    <section
      aria-label="newsletter"
      className="bg-satin-sheen-gold py-[56px] md:py-[80px]"
    >
      <Container className="grid gap-[28px] lg:grid-cols-[0.8fr_1fr] lg:items-center lg:gap-[60px]">
        <Reveal>
          <SectionSubtitle tone="dark">Subscribe Now</SectionSubtitle>

          <SectionTitle tone="dark" className="text-balance">
            Want to know about our offers first?
          </SectionTitle>
        </Reveal>

        <Reveal delay={0.1}>
          <NewsletterForm />
        </Reveal>
      </Container>
    </section>
  );
}
