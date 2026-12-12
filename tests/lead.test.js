import { validateLead, topicFromHash } from "../src/lib/lead.js";

const good = { name: " Ana ", email: "ana@shop.com", message: "Need ads help", topic: "marketing", company: "" };

test("valid lead is trimmed and ok", () => {
  expect(validateLead(good)).toEqual({
    ok: true,
    data: { name: "Ana", email: "ana@shop.com", message: "Need ads help", topic: "marketing" },
  });
});

test.each([
  [{ name: "" }, "name"],
  [{ name: "x".repeat(101) }, "name"],
  [{ email: "ana@" }, "email"],
  [{ email: "" }, "email"],
  [{ message: "   " }, "message"],
  [{ message: "x".repeat(5001) }, "message"],
  [{ topic: "crypto" }, "topic"],
  [{ topic: undefined }, "topic"],
])("rejects %o", (patch, field) => {
  const r = validateLead({ ...good, ...patch });
  expect(r.ok).toBe(false);
  expect(r.errors[field]).toEqual(expect.any(String));
});

test("missing fields don't throw", () => {
  expect(validateLead({}).ok).toBe(false);
});

test("hash preset", () => {
  expect(topicFromHash("#book")).toBe("consultation");
  expect(topicFromHash("#faq")).toBeNull();
  expect(topicFromHash("")).toBeNull();
});
