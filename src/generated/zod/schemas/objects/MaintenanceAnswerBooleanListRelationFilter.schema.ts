import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './MaintenanceAnswerBooleanWhereInput.schema'

export const MaintenanceAnswerBooleanListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanListRelationFilter, Prisma.MaintenanceAnswerBooleanListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).optional()
}).strict();
