"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const serviceOptions = [
  "General inquiry",
  "Import & Export",
  "Transportation",
  "Logistics Management",
];

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const payload = Object.fromEntries(formData.entries());
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your request.");
      }

      setStatus({
        type: "success",
        message: data.message || "Your message has been sent.",
      });
      return true;
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while sending your message.",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      action={async (formData) => {
        const succeeded = await handleSubmit(formData);

        if (succeeded) {
          const form = document.getElementById("contact-form") as HTMLFormElement | null;
          form?.reset();
        }
      }}
      className="panel space-y-5 p-6 sm:p-8"
      id="contact-form"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Full name
          </label>
          <input className="field-input" id="name" name="name" required />
        </div>
        <div>
          <label className="field-label" htmlFor="email">
            Email address
          </label>
          <input
            className="field-input"
            id="email"
            name="email"
            required
            type="email"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="phone">
            Phone number
          </label>
          <input className="field-input" id="phone" name="phone" />
        </div>
        <div>
          <label className="field-label" htmlFor="company">
            Company
          </label>
          <input className="field-input" id="company" name="company" />
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="service">
          Service needed
        </label>
        <select className="field-input" defaultValue={serviceOptions[0]} id="service" name="service">
          {serviceOptions.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="field-label" htmlFor="message">
          Message
        </label>
        <textarea
          className="field-textarea"
          id="message"
          name="message"
          placeholder="Tell us about the products or logistics support you need."
          required
          rows={6}
        />
      </div>

      {status.message ? (
        <div
          className={
            status.type === "success"
              ? "rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100"
              : "rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100"
          }
        >
          {status.message}
        </div>
      ) : null}

      <button
        className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
