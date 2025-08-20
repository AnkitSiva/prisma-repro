import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeScalarRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceTypeScalarRelationFilter, Prisma.MaintenanceTypeScalarRelationFilter> = z.object({
  is: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
