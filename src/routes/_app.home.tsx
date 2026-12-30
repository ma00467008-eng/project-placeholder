import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Gift, Headphones, Megaphone, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { Card } from "@/components/app/PageHeader";
import { getDemoUser } from "@/lib/demo-session";

export const Route = createFileRoute("/_app/home")({
  head: () => ({ meta: [{ title: "Home" }, { name: "description", content: "Your home dashboard." }] }),
  component: HomePage,
});

const shortcuts = [
  { label: "Guide", icon: BookOpen },
  { label: "Rewards", icon: Gift },
  { label: "Invite", icon: Users },
  { label: "Support", icon: Headphones },
  { label: "Events", icon: Sparkles },
  { label: "Favorites", icon: Star },
  { label: "Security", icon: ShieldCheck },
  { label: "News", icon: Megaphone },
];

const notices = [
  { title: "Welcome to the new app", date: "Today", body: "Explore your dashboard and set up your profile." },
  { title: "Profile tips", date: "Yesterday", body: "Add a nickname and keep your password safe." },
  { title: "Holiday support hours", date: "Dec 28", body: "Support replies may take a little longer this week." },
];

function HomePage() {
  const user = getDemoUser();
  return (
    <div className="space-y-4 px-4 pt-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[#6b7c74]">Hello,</p>
          <p className="text-lg font-bold">{user?.nickname ?? "Member"}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dff3ea] font-bold text-[#14a35c]">
          {(user?.nickname ?? "M").charAt(0)}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#34c77b] to-[#0f9455] p-5 text-white shadow-lg shadow-[#14a35c]/25">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15" />
        <div className="absolute -bottom-10 right-10 h-24 w-24 rounded-full bg-white/10" />
        <p className="text-xs opacity-90">Member ID</p>
        <p className="text-2xl font-black tracking-wide">{user?.uid}</p>
        <p className="mt-3 max-w-[70%] text-sm opacity-95">Your account is ready. Complete your profile to get started.</p>
        <button className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#14a35c]">Get started</button>
      </div>

      <div className="flex items-center gap-2 overflow-hidden rounded-full bg-white px-4 py-2.5 text-xs text-[#4f6158] shadow-sm">
        <Megaphone className="h-4 w-4 shrink-0 text-[#1fb26a]" />
        <span className="truncate">Notice: Keep your password private. Staff will never ask for it.</span>
      </div>

      <Card>
        <div className="grid grid-cols-4 gap-y-4">
          {shortcuts.map(({ label, icon: Icon }) => (
            <button key={label} className="flex flex-col items-center gap-1.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf7f0] text-[#1fb26a]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-medium text-[#4f6158]">{label}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold">Latest news</h2>
          <button className="flex items-center text-xs text-[#1fb26a]">
            More <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="divide-y divide-[#eef2f0]">
          {notices.map((n) => (
            <li key={n.title} className="py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{n.title}</p>
                <span className="text-[11px] text-[#a3b1aa]">{n.date}</span>
              </div>
              <p className="mt-1 text-xs text-[#6b7c74]">{n.body}</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
