import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CustomerCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.CustomerCountOutputTypeSelect, Prisma.CustomerCountOutputTypeSelect> = z.object({
  equipment: z.boolean().optional()
}).strict();
export const CustomerCountOutputTypeSelectObjectZodSchema = z.object({
  equipment: z.boolean().optional()
}).strict();
