import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CompanyCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.CompanyCountOutputTypeSelect, Prisma.CompanyCountOutputTypeSelect> = z.object({
  users: z.boolean().optional(),
  customers: z.boolean().optional()
}).strict();
export const CompanyCountOutputTypeSelectObjectZodSchema = z.object({
  users: z.boolean().optional(),
  customers: z.boolean().optional()
}).strict();
