import { z } from "zod";

function requiredText(label: string, limit: number) {
  return z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    // Match the API's character count, including supplementary Unicode characters.
    .refine((value) => Array.from(value).length <= limit, {
      message: `${label} must be ${limit} characters or fewer.`,
    });
}

const budgetSchema = z
  .union([z.string(), z.number()], { error: "Enter a budget in AED." })
  .transform((value) => String(value).trim())
  .pipe(
    z.string()
      .min(1, "Budget is required.")
      .regex(/^\d{1,10}(\.\d{1,2})?$/, "Enter up to 10 digits and 2 decimal places.")
      .refine((value) => Number(value) > 0, "Budget must be greater than zero."),
  );

export const createRequestSchema = z.object({
  title: requiredText("Title", 150),
  category: requiredText("Category", 100),
  budget: budgetSchema,
  city: requiredText("City", 100),
});

export type RequestFormValues = z.input<typeof createRequestSchema>;
