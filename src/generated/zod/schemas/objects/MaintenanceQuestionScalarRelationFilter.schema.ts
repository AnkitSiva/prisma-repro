import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionScalarRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceQuestionScalarRelationFilter, Prisma.MaintenanceQuestionScalarRelationFilter> = z.object({
  is: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
