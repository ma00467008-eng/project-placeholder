import type { ReactNode } from "react";

/** NOVA PLAY theme colours (matched to the reference palette). */
export const theme = {
  main: "#436df4",
  gradient: "linear-gradient(90deg,#434fee 0%,#4183f8 100%)",
  gradientV: "linear-gradient(180deg,#434fee 0%,#4183f8 100%)",
  bg: "#ebf2fb",
  text: "#04060a",
  text2: "#70798b",
  text3: "#bec6d4",
};

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-[64px] w-[64px] text-[30px]" : size === "sm" ? "h-8 w-8 text-[16px]" : "h-10 w-10 text-[20px]";
  const word = size === "lg" ? "text-[24px]" : size === "sm" ? "text-[15px]" : "text-[18px]";
  return (
    <div className={`flex items-center gap-2 ${size === "lg" ? "flex-col" : ""}`}>
      <span
        className={`flex ${box} items-center justify-center rounded-[12px] font-black italic ${
          light ? "bg-white text-[#436df4]" : "bg-[linear-gradient(135deg,#434fee,#4183f8)] text-white"
        } shadow-[0_4px_12px_rgba(67,109,244,.35)]`}
      >
        N
      </span>
      <span className={`${word} font-black italic tracking-wide ${light ? "text-white" : "text-[#436df4]"}`}>
        NOVA <span className={light ? "text-[#ffd76a]" : "text-[#feaa57]"}>PLAY</span>
      </span>
    </div>
  );
}

/** Blue gradient page header used on every inner page. */
export function PageHeader({ title, right, children }: { title: string; right?: ReactNode; children?: ReactNode }) {
  return (
    <header className="bg-[linear-gradient(90deg,#434fee_0%,#4183f8_100%)] px-4 pt-4 pb-5 text-white">
      <div className="flex items-center justify-between">
        <h1 className="text-[18px] font-bold">{title}</h1>
        {right}
      </div>
      {children}
    </header>
  );
}

/** Section title with the blue bar on the left, like the reference. */
export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="flex items-center gap-2 text-[16px] font-bold text-[#04060a]">
        <span className="h-4 w-[4px] rounded-full bg-[#436df4]" />
        {children}
      </h2>
      {right}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[10px] bg-white ${className.includes("p-0") ? "" : "p-4"} shadow-[0_2px_8px_rgba(67,109,244,.08)] ${className}`}>{children}</section>
  );
}
