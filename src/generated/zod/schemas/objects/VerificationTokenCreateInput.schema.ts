import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const VerificationTokenCreateInputObjectSchema: z.ZodType<Prisma.VerificationTokenCreateInput, Prisma.VerificationTokenCreateInput> = z.object({
  identifier: z.string(),
  token: z.string(),
  expires: z.date()
}).strict();
export const VerificationTokenCreateInputObjectZodSchema = z.object({
  identifier: z.string(),
  token: z.string(),
  expires: z.date()
}).strict();
