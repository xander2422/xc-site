import { TOPICS } from "../content";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v) => (typeof v === "string" ? v.trim() : "");

export function validateLead(input = {}) {
  const data = {
    name: str(input.name),
    email: str(input.email),
    message: str(input.message),
    topic: str(input.topic),
  };
  const errors = {};

  if (!data.name) errors.name = "Please add your name.";
  else if (data.name.length > 100) errors.name = "That name is too long.";

  if (!EMAIL.test(data.email) || data.email.length > 200) errors.email = "Please use a valid email address.";

  if (!data.message) errors.message = "Tell me a little about what you need.";
  else if (data.message.length > 5000) errors.message = "Please keep it under 5,000 characters.";

  if (!TOPICS.some((t) => t.value === data.topic)) errors.topic = "Please pick a topic.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function topicFromHash(hash) {
  return hash === "#book" ? "consultation" : null;
}

// Honeypot field: a name no browser autofills, so real visitors never trip it.
export const HONEYPOT = "hp_x7";

const FIELD_ORDER = ["name", "email", "topic", "message"];
export function firstErrorField(errors = {}) {
  return FIELD_ORDER.find((f) => errors[f]) ?? null;
}
