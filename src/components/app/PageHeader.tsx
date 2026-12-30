import type { ReactNode } from "react";

export function PageHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-[#f2f6f4]/95 px-4 py-4 backdrop-blur">
      <h1 className="text-lg font-bold">{title}</h1>
      {right}
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl bg-white p-4 shadow-[0_4px_20px_rgba(20,80,50,0.06)] ${className}`}>{children}</section>;
}
