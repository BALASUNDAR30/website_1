import { NextResponse } from "next/server";
import { validate, type ContactPayload } from "@/lib/contact-schema";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  // Never pretend delivery: refuse honestly when no backend is configured.
  if (!key || !to || !from) {
    return NextResponse.json(
      { ok: false, error: "The enquiry service is not configured yet, so your message was not sent. Please use the WhatsApp button below to send it instead." },
      { status: 503 },
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  const data: ContactPayload = {
    name: str("name"), email: str("email"), organization: str("organization"), country: str("country"),
    service: str("service"), title: str("title"), description: str("description"),
    timeline: str("timeline"), additional: str("additional"), website: str("website"),
  };

  // Honeypot: bots fill the hidden field. Pretend success without sending.
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validate(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, error: "Please correct the highlighted fields." }, { status: 422 });

  const rows: [string, string][] = [
    ["Name", data.name], ["Email", data.email], ["Organization", data.organization], ["Country", data.country],
    ["Service", data.service], ["Project title", data.title], ["Timeline", data.timeline],
    ["Description", data.description], ["Additional information", data.additional],
  ];
  const html = `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v || "-").replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: data.email,
        subject: `New enquiry: ${data.title.slice(0, 120).replace(/[\r\n]+/g, " ")}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "I could not send your message. Please try again, or send it on WhatsApp." }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact send failed", err);
    return NextResponse.json({ ok: false, error: "I could not send your message. Please try again, or send it on WhatsApp." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
