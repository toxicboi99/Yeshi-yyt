import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  className?: string;
};

export function Logo({ href = "/", className }: LogoProps) {
  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_12px_30px_rgba(40,74,45,0.12)]">
        <Image
          alt="Yeshi Yetsho Transport & Export logo"
          className="object-contain p-1.5"
          fill
          priority
          sizes="56px"
          src="/logo-yyt.png"
        />
      </div>
      <div>
        <div className="font-mono text-xs uppercase tracking-[0.35em] text-emerald-800/70">
          Transport & Export
        </div>
        <div className="text-sm font-semibold text-emerald-950 sm:text-base">
          Yeshi Yetsho
        </div>
      </div>
    </div>
  );

  return (
    <Link aria-label="Go to homepage" className="inline-flex" href={href}>
      {content}
    </Link>
  );
}
