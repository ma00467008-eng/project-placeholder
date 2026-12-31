import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Gift, Headphones, Megaphone, ShieldCheck, Sparkles, Star, Users, Volume2 } from "lucide-react";
import { Card, Logo, SectionTitle } from "@/components/app/PageHeader";
import { getCurrentUser } from "@/lib/demo-session";

export const Route = createFileRoute("/_app/home")({
  head: () => ({ meta: [{ title: "NOVA PLAY — Home" }, { name: "description", content: "Your NOVA PLAY home." }] }),
  component: HomePage,
});

// Each shortcut gets its own bright gradient bubble, like the reference's colourful round icons.
const shortcuts = [
  { label: "Guide", icon: BookOpen, bg: "linear-gradient(135deg,#6ea8f4,#436df4)" },
  { label: "Rewards", icon: Gift, bg: "linear-gradient(135deg,#ff8a8a,#fb5b5b)" },
  { label: "Invite", icon: Users, bg: "linear-gradient(135deg,#ffc27a,#feaa57)" },
  { label: "Support", icon: Headphones, bg: "linear-gradient(135deg,#5fd896,#18b660)" },
  { label: "Events", icon: Sparkles, bg: "linear-gradient(135deg,#dc9bff,#c86eff)" },
  { label: "Favorites", icon: Star, bg: "linear-gradient(135deg,#ffd76a,#f5a623)" },
  { label: "Security", icon: ShieldCheck, bg: "linear-gradient(135deg,#6ea8f4,#0a44ff)" },
  { label: "News", icon: Megaphone, bg: "linear-gradient(135deg,#7fd3f7,#2aa5e0)" },
];

const notices = [
  { title: "Welcome to NOVA PLAY", date: "Today", body: "Explore your dashboard and set up your profile." },
  { title: "Profile tips", date: "Yesterday", body: "Add a nickname and keep your password safe." },
  { title: "Holiday support hours", date: "Dec 28", body: "Support replies may take a little longer this week." },
];

function HomePage() {
  const user = getCurrentUser();
  return (
    <div>
      {/* Blue top area */}
      <div className="rounded-b-[24px] bg-[linear-gradient(180deg,#434fee_0%,#4183f8_100%)] px-4 pt-3 pb-6 text-white">
        <div className="flex items-center justify-between">
          <Logo light size="sm" />
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/70 bg-white/20 font-bold">
            {(user?.nickname ?? "N").charAt(0)}
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-[14px] bg-white/15 p-4 ring-1 ring-white/25">
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" />
          <div className="absolute -bottom-10 right-12 h-20 w-20 rounded-full bg-white/10" />
          <p className="text-[12px] opacity-90">Hello, {user?.nickname ?? "Member"}</p>
          <p className="mt-1 text-[12px] opacity-90">Member ID</p>
          <p className="text-[26px] font-black tracking-wide">{user?.uid}</p>
          <button className="mt-3 rounded-full bg-white px-4 py-1.5 text-[12px] font-bold text-[#436df4]">Get started</button>
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        {/* Notice bar */}
        <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[12px] text-[#04060a] shadow-[0_2px_8px_rgba(67,109,244,.08)]">
          <Volume2 className="h-4 w-4 shrink-0 text-[#436df4]" />
          <span className="flex-1 truncate">Keep your password private. Staff will never ask for it.</span>
          <button className="shrink-0 rounded-full bg-[linear-gradient(90deg,#434fee,#4183f8)] px-3 py-1 text-[12px] text-white">Detail</button>
        </div>

        {/* Round colourful shortcuts on the blue-tinted background, no white box */}
        <div className="grid grid-cols-4 gap-y-4">
          {shortcuts.map(({ label, icon: Icon, bg }) => (
            <button key={label} className="flex flex-col items-center gap-1.5">
              <span
                className="flex h-[54px] w-[54px] items-center justify-center rounded-full text-white shadow-[0_4px_10px_rgba(67,109,244,.25)] ring-2 ring-white"
                style={{ background: bg }}
              >
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-[12px] text-[#04060a]">{label}</span>
            </button>
          ))}
        </div>

        {/* Feature banners */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[12px] bg-[linear-gradient(135deg,#434fee,#4183f8)] p-3 text-white">
            <p className="text-[14px] font-bold">VIP Level</p>
            <p className="mt-1 text-[11px] opacity-90">Unlock more perks</p>
            <span className="mt-2 inline-block rounded-full bg-white/25 px-2 py-0.5 text-[11px]">VIP0</span>
          </div>
          <div className="rounded-[12px] bg-[linear-gradient(135deg,#c86eff,#6ea8f4)] p-3 text-white">
            <p className="text-[14px] font-bold">Daily check-in</p>
            <p className="mt-1 text-[11px] opacity-90">Build your streak</p>
            <span className="mt-2 inline-block rounded-full bg-white/25 px-2 py-0.5 text-[11px]">Daily</span>
          </div>
        </div>

        <div>
          <SectionTitle
            right={
              <button className="flex items-center rounded-[4px] bg-[#dbeaff] px-2 py-0.5 text-[11px] text-[#436df4]">
                More <ChevronRight className="h-3 w-3" />
              </button>
            }
          >
            Latest news
          </SectionTitle>
          <Card className="p-0">
            <ul className="divide-y divide-[#ebf2fb]">
              {notices.map((n) => (
                <li key={n.title} className="flex gap-3 px-4 py-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dbeaff] text-[#436df4]">
                    <Megaphone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[14px] font-semibold">{n.title}</p>
                      <span className="text-[11px] text-[#bec6d4]">{n.date}</span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#70798b]">{n.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
