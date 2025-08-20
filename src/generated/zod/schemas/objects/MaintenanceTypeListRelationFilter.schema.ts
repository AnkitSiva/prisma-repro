import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceTypeListRelationFilter, Prisma.MaintenanceTypeListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
