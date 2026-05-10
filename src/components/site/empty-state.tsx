import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="panel flex flex-col items-start gap-4 p-6 sm:p-8">
      <div className="eyebrow">Coming Soon</div>
      <h3 className="text-2xl font-semibold text-emerald-950">{title}</h3>
      <p className="max-w-2xl text-emerald-950/64">{description}</p>
      {actionHref && actionLabel ? (
        <Link
          className="inline-flex items-center rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          href={actionHref}
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
