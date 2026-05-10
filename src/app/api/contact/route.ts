import { NextResponse } from "next/server";
import { appendContactRow, isGoogleSheetsConfigured } from "@/lib/google-sheets";
import { contactFormSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please complete all required contact form fields.",
      },
      { status: 400 },
    );
  }

  if (!isGoogleSheetsConfigured()) {
    return NextResponse.json(
      {
        error: "The contact service is not configured yet. Please reach out by email for now.",
      },
      { status: 500 },
    );
  }

  try {
    await appendContactRow(parsed.data);

    return NextResponse.json({
      ok: true,
      message: "Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        error: "Your message could not be sent right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
