import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, CircleHelp, Copy, Globe, Info, KeyRound, LogOut, UserPen } from "lucide-react";
import { Card } from "@/components/app/PageHeader";
import { supabase } from "@/integrations/supabase/client";
import { getCurrentUser, logout, maskPhone } from "@/lib/demo-session";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "NOVA PLAY — Me" }, { name: "description", content: "Your profile and settings." }] }),
  component: ProfilePage,
});

const menu = [
  { label: "Edit profile", icon: UserPen },
  { label: "Change password", icon: KeyRound },
  { label: "Language", icon: Globe, value: "English" },
  { label: "Help & FAQ", icon: CircleHelp },
  { label: "About us", icon: Info },
];

function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [messageCount, setMessageCount] = useState(0);
  const daysActive = user ? Math.max(1, Math.ceil((Date.now() - new Date(user.joinedAt).getTime()) / 86_400_000)) : 1;

  useEffect(() => {
    supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .then(({ count }) => setMessageCount(count ?? 0));
  }, []);

  return (
    <div>
      <div className="rounded-b-[24px] bg-[linear-gradient(90deg,#434fee_0%,#4183f8_100%)] px-5 pb-16 pt-8 text-white">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/70 bg-white/20 text-2xl font-black">
            {(user?.nickname ?? "M").charAt(0)}
          </div>
          <div>
            <p className="text-lg font-bold">{user?.nickname}</p>
            <p className="text-xs opacity-90">{user ? maskPhone(user.email || user.phone) : ""}</p>
            <button
              onClick={() => user && navigator.clipboard?.writeText(user.uid)}
              className="mt-1 flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px]"
            >
              UID {user?.uid} <Copy className="h-3 w-3" />
            </button>
            <button
              onClick={() => user && navigator.clipboard?.writeText(user.inviteCode)}
              className="mt-1 flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px]"
            >
              Invite code {user?.inviteCode} <Copy className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="-mt-10 space-y-4 px-4">
        <Card className="grid grid-cols-3 divide-x divide-[#ebf2fb] text-center">
          <Stat label="Days active" value={String(daysActive)} />
          <Stat label="Messages" value={String(messageCount)} />
          <Stat label="Level" value="VIP0" />
        </Card>

        <Card className="p-0">
          <ul className="divide-y divide-[#ebf2fb]">
            {menu.map(({ label, icon: Icon, value }) => (
              <li key={label}>
                <button className="flex w-full items-center gap-3 px-4 py-4 text-left">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[linear-gradient(135deg,#6ea8f4,#436df4)] text-white"><Icon className="h-4 w-4" /></span>
                  <span className="flex-1 text-sm font-medium">{label}</span>
                  {value && <span className="text-xs text-[#70798b]">{value}</span>}
                  <ChevronRight className="h-4 w-4 text-[#bec6d4]" />
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <button
          onClick={async () => {
            await logout();
            navigate({ to: "/" });
          }}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#436df4] bg-transparent py-3.5 text-sm font-semibold text-[#436df4]"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-lg font-bold text-[#436df4]">{value}</p>
      <p className="text-[11px] text-[#70798b]">{label}</p>
    </div>
  );
}
