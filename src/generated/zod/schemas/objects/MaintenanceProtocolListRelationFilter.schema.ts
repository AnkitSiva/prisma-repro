import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceProtocolListRelationFilter, Prisma.MaintenanceProtocolListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
