import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema'

export const MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateManyMaintenanceTypeInput, Prisma.MaintenanceQuestionCreateManyMaintenanceTypeInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
export const MaintenanceQuestionCreateManyMaintenanceTypeInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
