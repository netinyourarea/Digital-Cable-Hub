import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/components/site/site-enquiry-schema";

describe("enquiry form validation", () => {
  it("rejects an invalid email address", () => {
    const result = enquirySchema.safeParse({
      name: "Taylor Reed",
      email: "not-an-email",
      phone: "",
      area: "Northside",
      message: "I would like to ask about internet service.",
    });

    expect(result.success).toBe(false);
  });

  it("requires a location and a useful message", () => {
    const result = enquirySchema.safeParse({
      name: "Taylor Reed",
      email: "taylor@example.com",
      phone: "",
      area: "",
      message: "Hi",
    });

    expect(result.success).toBe(false);
  });

  it("accepts a complete enquiry", () => {
    const result = enquirySchema.safeParse({
      name: "Taylor Reed",
      email: "taylor@example.com",
      phone: "555-010-2040",
      area: "Northside 10420",
      message: "I would like to ask about internet service at my address.",
    });

    expect(result.success).toBe(true);
  });
});