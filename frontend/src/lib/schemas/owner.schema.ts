import { z } from 'zod';

export const ownerSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(30, 'First name must be 30 characters or less'),

  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(30, 'Last name must be 30 characters or less'),

  address: z.string().min(1, 'Address is required'),

  city: z.string().min(1, 'City is required'),

  telephone: z.string().superRefine((val, ctx) => {
    if (!val || val.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Telephone is required',
      });
    }
    if (!/^\d{10}$/.test(val)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Telephone must be exactly 10 digits',
      });
    }
  }),
});

export type OwnerFormData = z.infer<typeof ownerSchema>;
