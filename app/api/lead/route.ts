import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  company?: string;
  email?: string;
  projectType?: string;
  message?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;

  const payload = {
    name: clean(body.name),
    company: clean(body.company),
    email: clean(body.email),
    projectType: clean(body.projectType),
    message: clean(body.message),
    submittedAt: new Date().toISOString(),
  };

  if (!payload.name || !payload.company || !payload.email || !payload.message) {
    return NextResponse.json(
      { message: "Please fill in all required details before submitting." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      {
        message:
          "Form saving is not configured yet. Add GOOGLE_SHEET_WEBHOOK_URL to connect this form to your Google Sheet.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Webhook returned ${response.status}`);
    }

    return NextResponse.json({
      message: "Thank you! Our team will shortly get in touch with you.",
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "Your details could not be sent right now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }
}
