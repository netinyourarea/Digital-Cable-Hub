import { z } from "zod";

export const SERVICE_OPTIONS = [
  { value: "internet", label: "Home internet assistance" },
  { value: "cable-tv", label: "TV & streaming assistance" },
  { value: "bundle", label: "Reviewing internet + TV together" },
  { value: "other", label: "Something else" },
] as const;

export const enquirySchema = z.object({
  service: z.enum(["internet", "cable-tv", "bundle", "other"]).default("internet"),
  name: z.string().trim().min(2, "Enter your name.").max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be 255 characters or fewer.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(25, "Phone number must be 25 characters or fewer.")
    .refine((value) => value.length === 0 || /^[0-9()+.\-\s]+$/.test(value), {
      message: "Use numbers and standard phone punctuation only.",
    }),
  area: z.string().trim().min(2, "Enter your town or postal code.").max(100, "Keep this to 100 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(1200, "Message must be 1,200 characters or fewer."),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;