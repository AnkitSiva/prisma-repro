import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './MaintenanceAnswerTextWhereInput.schema'

export const MaintenanceAnswerTextListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextListRelationFilter, Prisma.MaintenanceAnswerTextListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).optional()
}).strict();
