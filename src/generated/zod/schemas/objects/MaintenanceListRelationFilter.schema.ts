import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceListRelationFilter, Prisma.MaintenanceListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
