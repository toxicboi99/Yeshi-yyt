const statusMap: Record<
  string,
  {
    tone: "success" | "error" | "info";
    message: string;
  }
> = {
  "signed-in": {
    tone: "success",
    message: "Admin session started successfully.",
  },
  "signed-out": {
    tone: "info",
    message: "You have been signed out.",
  },
  "session-expired": {
    tone: "error",
    message: "Please sign in again to continue managing the site.",
  },
  "missing-auth-env": {
    tone: "error",
    message: "Admin credentials are not configured in the environment yet.",
  },
  "invalid-credentials": {
    tone: "error",
    message: "The admin username or password is incorrect.",
  },
  "missing-database": {
    tone: "error",
    message: "DATABASE_URL is missing, so CRUD changes cannot be saved yet.",
  },
  "invalid-product": {
    tone: "error",
    message: "Please complete every required product field before saving.",
  },
  "product-not-found": {
    tone: "error",
    message: "That product could not be found anymore.",
  },
  "duplicate-product-slug": {
    tone: "error",
    message: "Another product already uses that slug. Update the name or slug and try again.",
  },
  "product-saved": {
    tone: "success",
    message: "Product changes were saved.",
  },
  "product-deleted": {
    tone: "info",
    message: "Product deleted successfully.",
  },
  "invalid-gallery-item": {
    tone: "error",
    message: "Please complete every required gallery field before saving.",
  },
  "gallery-item-not-found": {
    tone: "error",
    message: "That gallery entry could not be found anymore.",
  },
  "gallery-item-saved": {
    tone: "success",
    message: "Gallery changes were saved.",
  },
  "gallery-item-deleted": {
    tone: "info",
    message: "Gallery entry deleted successfully.",
  },
};

type StatusBannerProps = {
  status?: string;
};

export function StatusBanner({ status }: StatusBannerProps) {
  if (!status || !statusMap[status]) {
    return null;
  }

  const tone = statusMap[status].tone;
  const classes =
    tone === "success"
      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
      : tone === "error"
        ? "border-rose-400/30 bg-rose-400/10 text-rose-100"
        : "border-white/15 bg-white/5 text-white/80";

  return (
    <div className={`rounded-3xl border px-5 py-4 text-sm ${classes}`}>
      {statusMap[status].message}
    </div>
  );
}
