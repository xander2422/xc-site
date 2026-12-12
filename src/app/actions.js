"use server";

import { validateLead, HONEYPOT } from "../lib/lead";
import { sendLeadEmail } from "../lib/mailer";

const FIELDS = ["name", "email", "message", "topic"];

export async function submitLead(_prevState, formData) {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")]));

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get(HONEYPOT) ?? "").trim()) {
    console.warn("[lead] honeypot hit, submission dropped");
    return { status: "success" };
  }

  const result = validateLead(values);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  try {
    await sendLeadEmail(result.data);
    return { status: "success" };
  } catch (err) {
    console.error("[lead] failed to send", err);
    return { status: "error", values };
  }
}
