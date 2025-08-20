import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCountOutputTypeSelect, Prisma.MaintenanceQuestionCountOutputTypeSelect> = z.object({
  booleanAnswers: z.boolean().optional(),
  textAnswers: z.boolean().optional(),
  dateAnswers: z.boolean().optional()
}).strict();
export const MaintenanceQuestionCountOutputTypeSelectObjectZodSchema = z.object({
  booleanAnswers: z.boolean().optional(),
  textAnswers: z.boolean().optional(),
  dateAnswers: z.boolean().optional()
}).strict();
