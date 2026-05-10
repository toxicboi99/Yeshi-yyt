import Link from "next/link";
import { ArrowRight, FileCheck2, PackageCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/lib/site";

const workflowSteps = [
  {
    title: "Product sourcing",
    description:
      "Selection and coordination of premium Bhutanese agricultural products based on buyer needs.",
    icon: PackageCheck,
  },
  {
    title: "Documentation",
    description:
      "Export paperwork, customs coordination, and compliance support handled with care.",
    icon: FileCheck2,
  },
  {
    title: "Transport execution",
    description:
      "Careful movement planning and dependable transport coordination from origin to destination.",
    icon: Truck,
  },
];

export default function ServicesPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive logistics solutions for your business"
          description="YYT supports import-export activity with strong coordination across documentation, transport, and logistics management."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article className="panel p-6" key={service.title}>
              <h2 className="text-2xl font-semibold text-emerald-950">
                {service.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-emerald-950/64">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="panel p-7 sm:p-8">
          <div className="eyebrow">How We Support Each Shipment</div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {workflowSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="rounded-[1.75rem] border border-emerald-900/8 bg-[#f8fbf4] p-5" key={step.title}>
                  <div className="inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-emerald-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-emerald-950/64">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="panel flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-emerald-950">
              Need a tailored logistics or export solution?
            </h2>
            <p className="mt-2 text-emerald-950/64">
              Talk to our team about product movement, customs support, and dependable delivery planning.
            </p>
          </div>
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            href="/contact"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
