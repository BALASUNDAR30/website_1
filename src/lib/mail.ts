/** Best-effort email to the site owner through Resend. Returns false (and never throws) if not configured or failing. */
export async function mailOwner(subject: string, html: string) {
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL, from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: subject.replace(/[\r\n]+/g, " ").slice(0, 150), html }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
