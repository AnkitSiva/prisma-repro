import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema'

export const MaintenanceAuditLogIncludeObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogInclude, Prisma.MaintenanceAuditLogInclude> = z.object({
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  user: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceAuditLogIncludeObjectZodSchema = z.object({
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  user: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional()
}).strict();
