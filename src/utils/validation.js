import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter a valid name"),
  email: z.string().trim().email("Enter a valid email"),
  address: z.string().trim().min(5, "Enter a valid address"),
  city: z.string().trim().min(2, "Enter city"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{5,6}$/, "Enter a valid 5 or 6 digit pincode")
});
