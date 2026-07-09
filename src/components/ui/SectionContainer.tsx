import type { ReactNode } from "react";

export default function SectionContainer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}
