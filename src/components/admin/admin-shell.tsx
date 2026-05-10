import Link from "next/link";
import type { ReactNode } from "react";
import { Box, Camera, LayoutDashboard, LogOut } from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { Logo } from "@/components/site/logo";

type AdminShellProps = {
  username: string;
  children: ReactNode;
};

const navItems = [
  {
    href: "/admin",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/products",
    label: "Products",
    icon: Box,
  },
  {
    href: "/admin/gallery",
    label: "Gallery",
    icon: Camera,
  },
];

export function AdminShell({ username, children }: AdminShellProps) {
  return (
    <div className="admin-theme min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(210,167,53,0.12),transparent_26%),linear-gradient(160deg,#031009_0%,#091910_55%,#020806_100%)]">
      <div className="shell py-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="panel h-fit p-5">
            <div className="space-y-6">
              <div className="space-y-4">
                <Logo href="/" />
                <div className="rounded-3xl border border-white/10 bg-black/20 p-4 text-sm text-white/60">
                  Signed in as <span className="font-semibold text-white">{username}</span>
                </div>
              </div>

              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                      href={item.href}
                      key={item.href}
                    >
                      <Icon className="h-4 w-4 text-amber-300" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <form action={logoutAction}>
                <button
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm font-medium text-white/75 transition hover:border-white/25 hover:text-white"
                  type="submit"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </form>
            </div>
          </aside>

          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
