import { ReactNode } from "react";

interface PageSectionProps {
  title: string;
  children: ReactNode;
}

export default function PageSection({ title, children }: PageSectionProps) {
  return (
    <section className="card">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}
