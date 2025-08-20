import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceScalarRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceScalarRelationFilter, Prisma.MaintenanceScalarRelationFilter> = z.object({
  is: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
