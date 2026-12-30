import { useEffect, useState } from "react";
import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Bell, CalendarCheck, Home, User } from "lucide-react";
import { getDemoUser, type DemoUser } from "@/lib/demo-session";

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
    const u = getDemoUser();
    if (!u) navigate({ to: "/" });
    else setUser(u);
  }, [navigate]);

  if (!user) return <div className="min-h-screen bg-[#f5f5f5]" />;

  return (
    <div className="min-h-screen bg-[linear-gradient(#daffea_0%,#f5f5f5_26%)] bg-fixed text-[#304a43]" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <div className="mx-auto min-h-screen w-full max-w-[480px] pb-24">
        <Outlet />
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[#d9efe4] bg-white/95 backdrop-blur">
        <div className="mx-auto grid max-w-[480px] grid-cols-4 pb-[env(safe-area-inset-bottom)]">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-[#969799]"
              activeProps={{ className: "!text-[#34935b]" }}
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
