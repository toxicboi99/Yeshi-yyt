import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/site/logo";

export function SiteFooter() {
  const contactItems = [siteConfig.location, siteConfig.phone, siteConfig.email].filter(Boolean);

  return (
    <footer className="border-t border-emerald-950/8 bg-[#eef4e6]">
      <div className="shell grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xl text-sm leading-7 text-emerald-950/68">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-900/70">
            Quick Links
          </h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-emerald-950/70">
            {siteConfig.navItems.map((item) => (
              <Link className="transition hover:text-emerald-700" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-900/70">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-emerald-950/70">
            {contactItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
