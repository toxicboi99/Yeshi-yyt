import Link from "next/link";
import { CheckCircle2, Globe2, Leaf, Truck } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/lib/site";

const pillarIcons = [Leaf, Globe2, Truck];

export default function AboutPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="About YYT"
          title="A trusted Bhutan-based import-export partner"
          description="Yeshi Yetsho Transport & Export is dedicated to bringing the finest agricultural products from Bhutan to global markets with care, reliability, and strong service values."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.trustPillars.map((pillar, index) => {
            const Icon = pillarIcons[index] || CheckCircle2;

            return (
              <article className="panel p-6" key={pillar.title}>
                <div className="inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-emerald-950">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-emerald-950/64">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="panel p-7">
            <div className="eyebrow">Our Mission</div>
            <p className="mt-5 text-lg leading-8 text-emerald-950/72">
              To deliver the freshest, highest-quality agricultural products from Bhutan to the world while maintaining sustainable practices and supporting local farmers.
            </p>
          </article>

          <article className="panel p-7">
            <div className="eyebrow">Our Vision</div>
            <p className="mt-5 text-lg leading-8 text-emerald-950/72">
              To be the most trusted name in Bhutanese agricultural exports, known for quality, reliability, and exceptional customer service.
            </p>
          </article>
        </div>

        <div className="panel p-7 sm:p-8">
          <div className="eyebrow">Why Choose YYT?</div>
          <h2 className="mt-4 text-3xl font-semibold text-emerald-950">
            Built on sourcing quality and dependable logistics
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {siteConfig.aboutPoints.map((point) => (
              <div className="flex items-start gap-3 rounded-3xl border border-emerald-900/8 bg-[#f8fbf4] p-4" key={point}>
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p className="text-sm leading-7 text-emerald-950/72">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-emerald-950">
              Ready to discuss sourcing or export requirements?
            </h2>
            <p className="mt-2 text-emerald-950/64">
              Reach out to our team for product availability, logistics planning, and quotations.
            </p>
          </div>
          <Link
            className="inline-flex items-center justify-center rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            href="/contact"
          >
            Contact YYT
          </Link>
        </div>
      </div>
    </section>
  );
}
