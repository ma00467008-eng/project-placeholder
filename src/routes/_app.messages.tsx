import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Megaphone } from "lucide-react";
import { Card, PageHeader } from "@/components/app/PageHeader";

export const Route = createFileRoute("/_app/messages")({
  head: () => ({ meta: [{ title: "Messages" }, { name: "description", content: "Notifications and announcements." }] }),
  component: MessagesPage,
});

const data = {
  notifications: [
    { title: "Account created", body: "Welcome! Your account is ready to use.", time: "Just now" },
    { title: "Security reminder", body: "Never share your password or codes with anyone.", time: "1d ago" },
  ],
  announcements: [
    { title: "App update", body: "We've refreshed the design and made pages faster.", time: "2d ago" },
    { title: "Support hours", body: "Support is available 9:00–21:00 every day.", time: "5d ago" },
  ],
};

function MessagesPage() {
  const [tab, setTab] = useState<keyof typeof data>("notifications");
  const Icon = tab === "notifications" ? Bell : Megaphone;
  return (
    <>
      <PageHeader title="Messages" />
      <div className="px-4">
        <div className="mb-4 grid grid-cols-2 rounded-full bg-white p-1 shadow-sm">
          {(Object.keys(data) as (keyof typeof data)[]).map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`rounded-full py-2 text-sm font-semibold capitalize ${tab === k ? "bg-[#34935b] text-white" : "text-[#6b7d77]"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {data[tab].map((m) => (
            <Card key={m.title} className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e6f7ee] text-[#34935b]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{m.title}</p>
                  <span className="text-[11px] text-[#969799]">{m.time}</span>
                </div>
                <p className="mt-1 text-xs text-[#6b7d77]">{m.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
