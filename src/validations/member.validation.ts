import { z } from 'zod';

// ── Create Member Validation ─────────────────

export const createMemberSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .min(2, 'Name must be at least 2 characters')
    .max(150, 'Name must not exceed 150 characters')
    .trim(),
  phoneNumber: z
    .string({ required_error: 'Phone number is required' })
    .min(7, 'Phone number must be at least 7 characters')
    .max(20, 'Phone number must not exceed 20 characters')
    .trim(),
  whatsappNumber: z
    .string()
    .max(20, 'WhatsApp number must not exceed 20 characters')
    .trim()
    .optional()
    .nullable(),
  imageUrl: z.string().optional().nullable(),
  batch: z.number({ required_error: 'Batch is required' }).int().positive(),
  jobLocation: z
    .string({ required_error: 'Job location is required' })
    .min(2, 'Job location must be at least 2 characters')
    .max(255, 'Job location must not exceed 255 characters')
    .trim(),
  permanentLocation: z
    .string({ required_error: 'Permanent location is required' })
    .min(2, 'Permanent location must be at least 2 characters')
    .max(255, 'Permanent location must not exceed 255 characters')
    .trim(),
  livingLocation: z
    .string({ required_error: 'Living location is required' })
    .min(2, 'Living location must be at least 2 characters')
    .max(255, 'Living location must not exceed 255 characters')
    .trim(),
  industryName: z
    .string({ required_error: 'Industry name is required' })
    .min(2, 'Industry name must be at least 2 characters')
    .max(255, 'Industry name must not exceed 255 characters')
    .trim(),
  jobPosition: z
    .string({ required_error: 'Job position is required' })
    .min(2, 'Job position must be at least 2 characters')
    .max(255, 'Job position must not exceed 255 characters')
    .trim(),
});

// ── Update Member Validation ─────────────────

export const updateMemberSchema = createMemberSchema.partial();

// ── Member ID Param ──────────────────────────

export const memberIdParamSchema = z.object({
  id: z.string().uuid('Invalid member ID format'),
});

// ── Types ────────────────────────────────────

export type CreateMemberInput = z.infer<typeof createMemberSchema>;
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>;
