vi.mock("../src/lib/mailer.js", () => ({ sendLeadEmail: vi.fn() }));

import { sendLeadEmail } from "../src/lib/mailer.js";
import { submitLead } from "../src/app/actions.js";
import { HONEYPOT } from "../src/lib/lead.js";

const fd = (o) => {
  const f = new FormData();
  Object.entries(o).forEach(([k, v]) => f.set(k, v));
  return f;
};
const good = { name: "Ana", email: "ana@shop.com", message: "Hi", topic: "consultation" };

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

test("success sends one email", async () => {
  sendLeadEmail.mockResolvedValueOnce();
  expect((await submitLead(null, fd(good))).status).toBe("success");
  expect(sendLeadEmail).toHaveBeenCalledTimes(1);
  expect(sendLeadEmail).toHaveBeenCalledWith({ name: "Ana", email: "ana@shop.com", message: "Hi", topic: "consultation" });
});

test("invalid returns errors and the typed values, sends nothing", async () => {
  const r = await submitLead(null, fd({ ...good, email: "nope" }));
  expect(r.status).toBe("invalid");
  expect(r.errors.email).toBeTruthy();
  expect(r.values.message).toBe("Hi");
  expect(sendLeadEmail).not.toHaveBeenCalled();
});

test("honeypot filled: fake success, nothing sent", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  expect((await submitLead(null, fd({ ...good, [HONEYPOT]: "Spam Inc" }))).status).toBe("success");
  expect(warn).toHaveBeenCalledTimes(1);
  expect(sendLeadEmail).not.toHaveBeenCalled();
});

test("mailer failure returns error, logs it, does not throw", async () => {
  sendLeadEmail.mockRejectedValueOnce(new Error("provider down"));
  const r = await submitLead(null, fd(good));
  expect(r.status).toBe("error");
  expect(r.values.name).toBe("Ana");
  expect(console.error).toHaveBeenCalled();
});
