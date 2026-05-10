import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Leaf,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { GalleryCard } from "@/components/site/gallery-card";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { getGalleryItems, getProducts } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

const trustIcons = [Leaf, Globe2, Truck];
const reasonIcons = [ShieldCheck, Leaf, Truck, CheckCircle2, Globe2, ShieldCheck];

export default async function HomePage() {
  const [featuredProducts, featuredGallery] = await Promise.all([
    getProducts({ featuredOnly: true, limit: 3 }),
    getGalleryItems({ featuredOnly: true, limit: 3 }),
  ]);

  return (
    <>
      <section className="shell py-10 sm:py-14 lg:py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-emerald-900/8 bg-[linear-gradient(135deg,#e7f2da_0%,#f6ecd2_55%,#fbfaf4_100%)] px-6 py-8 shadow-[0_30px_80px_rgba(73,112,71,0.14)] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(circle_at_20%_80%,rgba(60,125,74,0.18),transparent_32%),radial-gradient(circle_at_80%_85%,rgba(49,97,62,0.12),transparent_28%)]" />
          <div className="pointer-events-none absolute -right-14 top-0 h-64 w-64 rounded-full bg-amber-200/45 blur-3xl" />
          <div className="pointer-events-none absolute left-12 top-10 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-7">
              <div className="eyebrow">Premium Bhutanese agricultural exports</div>
              <div className="space-y-5">
                <h1 className="text-balance text-5xl font-semibold tracking-tight text-emerald-950 sm:text-6xl">
                  Delivering Freshness Across Borders
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-emerald-950/72 sm:text-xl">
                  Premium agricultural products from the heart of Bhutan to the world.
                  Specializing in cardamom, ginger, orange, rubia, and pipla exports.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-emerald-950 transition hover:bg-amber-300"
                  href="/contact"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-950/12 bg-white/80 px-6 py-3.5 text-sm font-semibold text-emerald-900 transition hover:border-emerald-800/20 hover:bg-white"
                  href="/products"
                >
                  Browse Products
                </Link>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {siteConfig.trustPillars.map((pillar, index) => {
                  const Icon = trustIcons[index] || CheckCircle2;

                  return (
                    <article
                      className="rounded-[1.75rem] border border-white/55 bg-white/72 p-4 shadow-[0_18px_40px_rgba(59,95,58,0.08)]"
                      key={pillar.title}
                    >
                      <div className="inline-flex rounded-2xl bg-emerald-100 p-2.5 text-emerald-800">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-4 text-lg font-semibold text-emerald-950">
                        {pillar.title}
                      </h2>
                      <p className="mt-2 text-sm leading-7 text-emerald-950/64">
                        {pillar.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="panel border-white/70 bg-white/78 p-5 sm:p-7">
                <div className="rounded-[2rem] border border-emerald-900/8 bg-[linear-gradient(160deg,#ffffff_0%,#edf5e8_65%,#e5efdd_100%)] p-6">
                  <div className="relative mx-auto h-72 max-w-[22rem]">
                    <Image
                      alt="Yeshi Yetsho Transport & Export logo"
                      className="object-contain"
                      fill
                      priority
                      sizes="(min-width: 1024px) 32vw, 100vw"
                      src="/logo-yyt.png"
                    />
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl border border-emerald-900/8 bg-white/80 p-4">
                    <div className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-800/70">
                      Origin
                    </div>
                    <div className="mt-2 text-lg font-semibold text-emerald-950">
                      Bhutan-grown produce
                    </div>
                  </div>
                  <div className="rounded-3xl border border-emerald-900/8 bg-white/80 p-4">
                    <div className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-800/70">
                      Focus
                    </div>
                    <div className="mt-2 text-lg font-semibold text-emerald-950">
                      Export, transport, and logistics
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-3xl border border-emerald-900/8 bg-white/80 p-5">
                  <div className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-800/70">
                    Signature products
                  </div>
                  <p className="mt-3 text-sm leading-7 text-emerald-950/68">
                    Cardamom, ginger, orange, rubia, and pipla sourced with a strong focus on freshness, handling quality, and dependable export coordination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-8 sm:py-10">
        <div className="mb-8 text-center">
          <div className="eyebrow">Our Impact in Numbers</div>
          <h2 className="mt-4 text-3xl font-semibold text-emerald-950 sm:text-4xl">
            Building trust through excellence and reliability
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {siteConfig.impactStats.map((stat) => (
            <article className="panel p-6 text-center" key={stat.label}>
              <div className="text-4xl font-semibold text-emerald-950">{stat.value}</div>
              <div className="mt-3 text-sm uppercase tracking-[0.2em] text-emerald-900/60">
                {stat.label}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured Products"
            title="Discover our premium selection of fresh agricultural products"
            description="From aromatic spices to orchard-fresh produce, YYT supplies carefully selected Bhutanese goods for reliable export."
          />
          <Link
            className="hidden text-sm font-medium text-emerald-800 transition hover:text-emerald-950 md:inline-flex"
            href="/products"
          >
            View All Products
          </Link>
        </div>

        {featuredProducts.length ? (
          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-3">
            {siteConfig.sampleProducts.map((product) => (
              <article className="panel p-6" key={product.name}>
                <div className="rounded-full border border-amber-500/18 bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
                  {product.name}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-emerald-950">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-950/68">
                  {product.summary}
                </p>
                <p className="mt-4 text-sm font-medium text-emerald-800">
                  {product.note}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="shell py-14 sm:py-16">
        <SectionHeading
          eyebrow="Why Choose YYT?"
          title="We stand out in the industry with our commitment to quality and service excellence"
          description="Our business is built around careful sourcing, dependable handling, and long-term client trust."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteConfig.reasons.map((reason, index) => {
            const Icon = reasonIcons[index] || CheckCircle2;

            return (
              <article className="panel p-6" key={reason.title}>
                <div className="inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-emerald-950">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-950/64">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Our Services"
            title="Comprehensive logistics solutions for your business"
            description="YYT supports product movement with dependable export documentation, transport coordination, and logistics planning."
          />
          <Link
            className="hidden text-sm font-medium text-emerald-800 transition hover:text-emerald-950 md:inline-flex"
            href="/services"
          >
            Learn More About Our Services
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article className="panel p-6" key={service.title}>
              <h3 className="text-2xl font-semibold text-emerald-950">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-emerald-950/64">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Gallery"
            title="A closer look at YYT products and operations"
            description="Browse highlights from our produce, transport handling, and export journey."
          />
          <Link
            className="hidden text-sm font-medium text-emerald-800 transition hover:text-emerald-950 md:inline-flex"
            href="/gallery"
          >
            View Gallery
          </Link>
        </div>

        {featuredGallery.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredGallery.map((item) => (
              <GalleryCard item={item} key={item.id} />
            ))}
          </div>
        ) : (
          <div className="panel p-8">
            <p className="text-lg leading-8 text-emerald-950/68">
              Gallery updates will appear here as we continue adding product, transport, and export highlights.
            </p>
          </div>
        )}
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="panel overflow-hidden bg-[linear-gradient(140deg,#1d6a40_0%,#2b7d4e_45%,#3c915d_100%)] p-8 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/90">
                Ready to work together?
              </div>
              <h2 className="text-balance text-3xl font-semibold sm:text-4xl">
                Ready to Import Premium Bhutanese Products?
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-white/78">
                Join hundreds of satisfied clients worldwide. Get a quote today and experience the YYT difference.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-amber-300"
                href="/contact"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-full border border-white/18 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="/products"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
