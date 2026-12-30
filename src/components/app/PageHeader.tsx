import type { ReactNode } from "react";

export function PageHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between bg-transparent px-4 py-4 backdrop-blur">
      <h1 className="text-lg font-bold">{title}</h1>
      {right}
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg bg-white p-4 border border-[#d9efe4] ${className}`}>{children}</section>;
}
