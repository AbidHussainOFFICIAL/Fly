import clsx from "clsx";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
  title: string;
  description?: string;
  /** A shorter band, for pages where the form should be near the top. */
  compact?: boolean;
}

/** Title block for inner pages. The top padding clears the fixed header. */
export function PageHeader({ title, description, compact }: PageHeaderProps) {
  return (
    <section
      aria-label="page title"
      className={clsx(
        "bg-phthalo-green-2 text-center",
        compact ? "pt-[130px] pb-[44px]" : "pt-[170px] pb-[70px]",
      )}
    >
      <Container>
        <h1 className="text-fs-2 leading-[1.2] tracking-[-2px] text-white">
          {title}
        </h1>

        {description && (
          <p className="mx-auto mt-[20px] max-w-[640px] text-fs-6">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
