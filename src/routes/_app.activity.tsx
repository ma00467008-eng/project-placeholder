import { createFileRoute } from "@tanstack/react-router";
import { Award, CalendarCheck, Gift, Trophy } from "lucide-react";
import { Logo } from "@/components/app/PageHeader";

export const Route = createFileRoute("/_app/activity")({
  head: () => ({ meta: [{ title: "NOVA PLAY — Activity" }, { name: "description", content: "Events and activities." }] }),
  component: ActivityPage,
});

const top = [
  { label: "Activity Award", icon: Award, bg: "linear-gradient(135deg,#ff9a7a,#fb5b5b)" },
  { label: "Leaderboard", icon: Trophy, bg: "linear-gradient(135deg,#5fd896,#18b660)" },
];

const cards = [
  { title: "Gifts", desc: "Enter a redemption code to receive a gift.", icon: Gift, bg: "linear-gradient(135deg,#ff8a6a,#fb5b5b)" },
  { title: "Attendance bonus", desc: "The more days in a row you sign in, the bigger the reward.", icon: CalendarCheck, bg: "linear-gradient(135deg,#ffc27a,#feaa57)" },
];

const banners = [
  { title: "VIP Level", tag: "VIP", bg: "linear-gradient(120deg,#3b2fc9,#c86eff)" },
  { title: "Welcome gift", tag: "New", bg: "linear-gradient(120deg,#fb5b5b,#feaa57)" },
  { title: "Monthly leaderboard", tag: "Monthly", bg: "linear-gradient(120deg,#0a44ff,#6ea8f4)" },
];

function ActivityPage() {
  return (
    <>
      <header className="flex flex-col items-center bg-[linear-gradient(90deg,#434fee_0%,#4183f8_100%)] px-4 pt-3 pb-6 text-white">
        <Logo light size="sm" />
        <p className="mt-3 text-[13px] opacity-95">Join events and collect rewards</p>
      </header>

      <div className="flex justify-center gap-12 bg-[#ebf2fb] pt-3">
        {top.map(({ label, icon: Icon, bg }) => (
          <button key={label} className="flex flex-col items-center gap-1.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] text-white shadow" style={{ background: bg }}>
              <Icon className="h-6 w-6" />
            </span>
            <span className="text-[12px] text-[#70798b]">{label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3 px-4 pt-4">
        <div className="grid grid-cols-2 gap-3">
          {cards.map(({ title, desc, icon: Icon, bg }) => (
            <div key={title} className="overflow-hidden rounded-[10px] bg-white">
              <div className="flex h-[96px] items-center justify-center text-white" style={{ background: bg }}>
                <Icon className="h-12 w-12 drop-shadow" />
              </div>
              <div className="p-3">
                <p className="text-[14px] font-bold">{title}</p>
                <p className="mt-1 text-[12px] leading-4 text-[#70798b]">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {banners.map(({ title, tag, bg }) => (
          <div key={title} className="overflow-hidden rounded-[10px] bg-white">
            <div className="relative flex h-[120px] items-center px-5 text-white" style={{ background: bg }}>
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/15" />
              <div className="absolute bottom-[-30px] right-20 h-20 w-20 rounded-full bg-white/10" />
              <p className="text-[26px] font-black italic drop-shadow">{title}</p>
              <span className="absolute right-4 top-3 rounded-full bg-white/25 px-2 py-0.5 text-[11px] font-semibold">{tag}</span>
            </div>
            <p className="px-3 py-2.5 text-[15px] font-bold">{title}</p>
          </div>
        ))}
      </div>
    </>
  );
}
