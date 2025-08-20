import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceQuestionListRelationFilter, Prisma.MaintenanceQuestionListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
