import { z } from 'zod';

export const petSchema = z.object({
  name: z.string().min(1, 'Pet name is required'),

  birthDate: z
    .string()
    .min(1, 'Birth date is required')
    .refine(
      (date) => {
        const birthDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return birthDate <= today;
      },
      { message: 'Birth date cannot be in the future' }
    ),

  petTypeId: z.string().min(1, 'Pet type is required'),
});

export type PetFormData = z.infer<typeof petSchema>;
