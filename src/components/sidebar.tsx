"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, Settings, LogOut, Plus } from "lucide-react";
import { Button } from "./ui/button";

interface SidebarProps {
  user?: {
    id: string;
    email: string;
    name: string | null;
    workspaces?: any[];
    subscription?: any;
  };
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <aside className="w-64 border-r bg-card min-h-screen p-6">
      <div className="mb-8">
        <h2 className="text-xl font-bold">TaskFlow</h2>
        {user && (
          <p className="text-sm text-muted-foreground truncate">{user.email}</p>
        )}
      </div>

      <nav className="space-y-2 mb-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start gap-3"
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      {user?.workspaces && user.workspaces.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
            Workspaces
          </h3>
          <div className="space-y-2">
            {user.workspaces.map((wm) => (
              <Link
                key={wm.workspace.id}
                href={`/dashboard/workspaces/${wm.workspace.id}`}
              >
                <Button variant="ghost" className="w-full justify-start gap-3">
                  <FolderKanban className="w-4 h-4" />
                  {wm.workspace.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto pt-8 border-t">
        <Link href="/dashboard/settings">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </Link>
        <form action="/api/auth/signout" method="POST">
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 text-destructive"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </form>
      </div>
    </aside>
  );
}
