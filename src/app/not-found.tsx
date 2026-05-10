import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell py-24">
      <div className="panel mx-auto max-w-2xl space-y-5 p-8 text-center">
        <div className="eyebrow">Not found</div>
        <h1 className="text-4xl font-semibold text-emerald-950">That page does not exist.</h1>
        <p className="text-emerald-950/64">
          The requested route could not be found. You can head back to the homepage or review the
          catalog from there.
        </p>
        <div>
          <Link
            className="inline-flex items-center rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white"
            href="/"
          >
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
