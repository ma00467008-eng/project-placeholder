import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Gift, Trophy } from "lucide-react";
import { Card, PageHeader } from "@/components/app/PageHeader";

export const Route = createFileRoute("/_app/activity")({
  head: () => ({ meta: [{ title: "Activity" }, { name: "description", content: "Events and activities." }] }),
  component: ActivityPage,
});

const events = [
  { title: "Daily check-in", desc: "Open the app every day to build your streak.", icon: CalendarCheck, tag: "Daily" },
  { title: "Welcome gift", desc: "A small thank-you for new members.", icon: Gift, tag: "New" },
  { title: "Monthly leaderboard", desc: "See this month's most active members.", icon: Trophy, tag: "Monthly" },
];

function ActivityPage() {
  return (
    <>
      <PageHeader title="Activity" />
      <div className="space-y-3 px-4">
        {events.map(({ title, desc, icon: Icon, tag }) => (
          <Card key={title} className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#34935b] text-white">
              <Icon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold">{title}</p>
                <span className="rounded-full bg-[#e6f7ee] px-2 py-0.5 text-[10px] font-semibold text-[#34935b]">{tag}</span>
              </div>
              <p className="mt-1 text-xs text-[#6b7d77]">{desc}</p>
            </div>
            <button className="rounded-full bg-[#34935b] px-3 py-1.5 text-xs font-semibold text-white">View</button>
          </Card>
        ))}
      </div>
    </>
  );
}
