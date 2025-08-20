import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCountOutputTypeSelect, Prisma.MaintenanceProtocolCountOutputTypeSelect> = z.object({
  booleanAnswers: z.boolean().optional(),
  textAnswers: z.boolean().optional(),
  dateAnswers: z.boolean().optional()
}).strict();
export const MaintenanceProtocolCountOutputTypeSelectObjectZodSchema = z.object({
  booleanAnswers: z.boolean().optional(),
  textAnswers: z.boolean().optional(),
  dateAnswers: z.boolean().optional()
}).strict();
