import { useEffect, useState } from "react";
import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Bell, CalendarCheck, Home, User } from "lucide-react";
import { loadCurrentUser, type DemoUser } from "@/lib/demo-session";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/activity", label: "Activity", icon: CalendarCheck },
  { to: "/messages", label: "Messages", icon: Bell },
  { to: "/profile", label: "Me", icon: User },
] as const;

function AppLayout() {
  const navigate = useNavigate();
  const [user, setUser] = useState<DemoUser | null>(null);

  useEffect(() => {
    loadCurrentUser().then((u) => {
      if (!u) navigate({ to: "/" });
      else setUser(u);
    });
  }, [navigate]);

  if (!user) return <div className="min-h-screen bg-[#ebf2fb]" />;

  return (
    <div className="min-h-screen bg-[#ebf2fb] text-[#04060a]" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <div className="min-h-screen w-full pb-24">
        <Outlet />
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-20 bg-white shadow-[0_-2px_10px_rgba(67,109,244,.12)]">
        <div className="grid w-full grid-cols-4 pb-[env(safe-area-inset-bottom)]">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-[#bec6d4]"
              activeProps={{ className: "!text-[#436df4]" }}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
