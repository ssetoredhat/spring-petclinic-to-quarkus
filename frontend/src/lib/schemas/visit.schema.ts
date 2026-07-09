import { z } from 'zod';

export const visitSchema = z.object({
  date: z
    .string()
    .min(1, 'Visit date is required')
    .refine(
      (date) => {
        const visitDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return visitDate > today;
      },
      { message: 'Visit date must be after today' }
    ),

  description: z.string().min(1, 'Description is required'),
});

export type VisitFormData = z.infer<typeof visitSchema>;
