import Link from "next/link";
import { siteConfig } from "@/lib/site";

function sanitizeWhatsappNumber(value: string) {
  return value.replace(/[^\d]/g, "");
}

export function WhatsAppFloat() {
  const configuredNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    siteConfig.whatsappNumber ||
    siteConfig.phone;
  const phone = sanitizeWhatsappNumber(configuredNumber);
  const message = encodeURIComponent(siteConfig.whatsappMessage);
  const href = phone ? `https://wa.me/${phone}?text=${message}` : "/contact";

  return (
    <Link
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[70] inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_rgba(37,211,102,0.45)] transition duration-300 hover:scale-105 hover:shadow-[0_24px_60px_rgba(37,211,102,0.55)] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
      href={href}
      prefetch={false}
      rel={phone ? "noopener noreferrer" : undefined}
      target={phone ? "_blank" : undefined}
      title="Chat with YYT on WhatsApp"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-55 blur-xl transition duration-300 group-hover:opacity-75" />
      <span className="pointer-events-none absolute inset-[-8px] animate-ping rounded-full border border-[#25D366]/45 opacity-60" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-[#25D366]">
        <svg
          aria-hidden="true"
          className="h-8 w-8 fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M19.05 4.94A9.8 9.8 0 0 0 12.06 2C6.6 2 2.16 6.43 2.16 11.9c0 1.75.46 3.46 1.33 4.96L2 22l5.27-1.38a9.88 9.88 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.44 9.9-9.9a9.8 9.8 0 0 0-2.92-7ZM12.07 20.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.17 8.17 0 0 1-1.27-4.39c0-4.52 3.68-8.2 8.22-8.2 2.2 0 4.27.85 5.82 2.4a8.16 8.16 0 0 1 2.4 5.81c0 4.53-3.69 8.22-8.2 8.22Zm4.5-6.12c-.24-.12-1.44-.71-1.67-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.21-.72-.65-1.2-1.45-1.34-1.69-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.09 3.62.57.24 1.01.39 1.36.49.57.18 1.09.16 1.5.1.46-.07 1.44-.59 1.64-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </span>
    </Link>
  );
}
