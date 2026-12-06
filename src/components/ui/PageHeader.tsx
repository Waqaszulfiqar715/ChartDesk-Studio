import type { ReactNode } from "react";
import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-hair pt-16 pb-12 sm:pt-20">
      <Container>
        <p className="mono-label mb-4 flex items-center gap-3">
          <span className="h-px w-6 bg-signal/60" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-display-sm font-semibold">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-7 text-mist-300">
            {description}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </header>
  );
}
