import { describe, expect, it } from "vitest";
import { contactEmailHtml } from "@/lib/email-templates";

describe("inbox emails", () => {
  it("escapes visitor-typed HTML so it cannot inject markup into the team inbox", () => {
    const html = contactEmailHtml({ name: "<b>x</b>", email: "a@b.co", subject: "Hi", message: "<script>alert(1)</script>" });
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
