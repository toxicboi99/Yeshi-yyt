import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/site/section-heading";
import { siteConfig } from "@/lib/site";

const contactDetails = [
  siteConfig.email
    ? {
        title: "Email",
        value: siteConfig.email,
        icon: Mail,
      }
    : null,
  siteConfig.phone
    ? {
        title: "Phone",
        value: siteConfig.phone,
        icon: Phone,
      }
    : null,
  siteConfig.location
    ? {
        title: "Location",
        value: siteConfig.location,
        icon: MapPin,
      }
    : null,
].filter(Boolean) as Array<{
  title: string;
  value: string;
  icon: typeof Mail;
}>;

export default function ContactPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what you need and our team will get back to you"
            description="Contact YYT for product sourcing, export coordination, transport support, or general business inquiries."
          />

          <div className="grid gap-4">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div className="panel flex items-start gap-4 p-5" key={detail.title}>
                  <div className="rounded-2xl border border-amber-400/20 bg-amber-100 p-3 text-amber-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-900/50">
                      {detail.title}
                    </div>
                    <div className="mt-2 text-lg text-emerald-950">{detail.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
