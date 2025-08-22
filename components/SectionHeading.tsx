import { ReactNode } from "react";

export default function SectionHeading({
  kicker, title, children,
}: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <div className="space-y-2">
      {kicker && <span className="badge inline-block">{kicker}</span>}
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      {children && <p className="text-neutral-300 max-w-2xl">{children}</p>}
    </div>
  );
}
