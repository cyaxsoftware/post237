import { describe, expect, it } from "vitest";
import { mailtoTemplate } from "./mailto";

describe("mailtoTemplate", () => {
  it("encodes the subject and a line per field", () => {
    const href = mailtoTemplate("post@example.org", "Transfer request – Post 237", ["Name", "City"]);
    expect(href.startsWith("mailto:post@example.org?subject=Transfer%20request%20%E2%80%93%20Post%20237&body=")).toBe(true);
    const body = decodeURIComponent(href.split("&body=")[1]);
    expect(body).toBe("Name: \r\nCity: ");
  });
});
