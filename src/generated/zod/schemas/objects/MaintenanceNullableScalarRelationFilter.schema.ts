import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceNullableScalarRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceNullableScalarRelationFilter, Prisma.MaintenanceNullableScalarRelationFilter> = z.object({
  is: z.lazy(() => MaintenanceWhereInputObjectSchema).nullish(),
  isNot: z.lazy(() => MaintenanceWhereInputObjectSchema).nullish()
}).strict();
export const MaintenanceNullableScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => MaintenanceWhereInputObjectSchema).nullish(),
  isNot: z.lazy(() => MaintenanceWhereInputObjectSchema).nullish()
}).strict();
