import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './MaintenanceAnswerDateWhereInput.schema'

export const MaintenanceAnswerDateListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateListRelationFilter, Prisma.MaintenanceAnswerDateListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).optional()
}).strict();
