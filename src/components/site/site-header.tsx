import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/site/logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/8 bg-[rgba(247,244,234,0.88)] backdrop-blur-xl">
      <div className="shell flex min-h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 text-sm text-emerald-950/72 md:flex">
          {siteConfig.navItems.map((item) => (
            <Link
              className="transition hover:text-emerald-700"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700" href="/contact">
            Get a quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <details className="relative md:hidden">
          <summary className="list-none rounded-full border border-emerald-950/10 bg-white px-4 py-2 text-sm text-emerald-950/80">
            Menu
          </summary>
          <div className="absolute right-0 top-14 w-56 rounded-3xl border border-emerald-950/10 bg-white p-4 shadow-2xl">
            <div className="flex flex-col gap-3">
              {siteConfig.navItems.map((item) => (
                <Link
                  className="rounded-2xl px-3 py-2 text-sm text-emerald-950/72 transition hover:bg-emerald-50 hover:text-emerald-800"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-semibold text-white"
                href="/contact"
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
