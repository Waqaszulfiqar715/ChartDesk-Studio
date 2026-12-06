import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
}: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-24", className)}>
      <Container>
        {(eyebrow || title || description) && (
          <div
            className={cn(
              "mb-10 max-w-2xl",
              align === "center" && "mx-auto text-center",
            )}
          >
            {eyebrow && (
              <p className="mono-label mb-4 flex items-center gap-3">
                <span className="h-px w-6 bg-signal/60" aria-hidden />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-semibold sm:text-[2.6rem]">{title}</h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-7 text-mist-300">{description}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
