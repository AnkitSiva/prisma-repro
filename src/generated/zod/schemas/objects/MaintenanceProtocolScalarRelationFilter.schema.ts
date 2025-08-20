import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolScalarRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceProtocolScalarRelationFilter, Prisma.MaintenanceProtocolScalarRelationFilter> = z.object({
  is: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
