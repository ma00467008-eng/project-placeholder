import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Megaphone } from "lucide-react";
import { Card, PageHeader } from "@/components/app/PageHeader";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_app/messages")({
  head: () => ({ meta: [{ title: "NOVA PLAY — Messages" }, { name: "description", content: "Notifications and announcements." }] }),
  component: MessagesPage,
});

type Item = { id: string; title: string; body: string; created_at: string; read_at?: string | null };
type Tab = "notifications" | "announcements";
const tabs: Tab[] = ["notifications", "announcements"];

function timeAgo(iso: string) {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function MessagesPage() {
  const [tab, setTab] = useState<Tab>("notifications");
  const [data, setData] = useState<Record<Tab, Item[]>>({ notifications: [], announcements: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from("notifications").select("id, title, body, created_at, read_at").order("created_at", { ascending: false }).limit(50),
      supabase.from("announcements").select("id, title, body, created_at").order("created_at", { ascending: false }).limit(50),
    ]).then(([n, a]) => {
      setData({ notifications: n.data ?? [], announcements: a.data ?? [] });
      setLoading(false);
      // Opening the page marks your unread notifications as read.
      if (n.data?.some((m) => !m.read_at)) {
        supabase.from("notifications").update({ read_at: new Date().toISOString() }).is("read_at", null).then(() => {});
      }
    });
  }, []);

  const Icon = tab === "notifications" ? Bell : Megaphone;
  return (
    <>
      <PageHeader title="Messages">
        <div className="mt-4 grid grid-cols-2 rounded-full bg-white/20 p-1">
          {tabs.map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`rounded-full py-2 text-sm font-semibold capitalize ${tab === k ? "bg-white text-[#436df4]" : "text-white"}`}
            >
              {k}
            </button>
          ))}
        </div>
      </PageHeader>
      <div className="px-4 pt-4">
        <div className="space-y-3">
          {loading && <p className="py-8 text-center text-xs text-[#70798b]">Loading…</p>}
          {!loading && data[tab].length === 0 && <p className="py-8 text-center text-xs text-[#70798b]">No {tab} yet.</p>}
          {data[tab].map((m) => (
            <Card key={m.id} className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#6ea8f4,#436df4)] text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    {m.title}
                    {tab === "notifications" && !m.read_at && <span className="ml-1.5 inline-block h-2 w-2 rounded-full bg-[#fb5b5b]" />}
                  </p>
                  <span className="text-[11px] text-[#70798b]">{timeAgo(m.created_at)}</span>
                </div>
                <p className="mt-1 text-xs text-[#70798b]">{m.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
