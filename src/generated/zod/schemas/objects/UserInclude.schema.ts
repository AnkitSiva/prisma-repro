import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { AccountFindManySchema } from '../findManyAccount.schema';
import { SessionFindManySchema } from '../findManySession.schema';
import { CompanyArgsObjectSchema } from './CompanyArgs.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceProtocolFindManySchema } from '../findManyMaintenanceProtocol.schema';
import { MaintenanceAuditLogFindManySchema } from '../findManyMaintenanceAuditLog.schema';
import { UserCountOutputTypeArgsObjectSchema } from './UserCountOutputTypeArgs.schema'

export const UserIncludeObjectSchema: z.ZodType<Prisma.UserInclude, Prisma.UserInclude> = z.object({
  accounts: z.union([z.boolean(), z.lazy(() => AccountFindManySchema)]).optional(),
  sessions: z.union([z.boolean(), z.lazy(() => SessionFindManySchema)]).optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  assignedMaintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  createdProtocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  maintenanceAuditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => UserCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const UserIncludeObjectZodSchema = z.object({
  accounts: z.union([z.boolean(), z.lazy(() => AccountFindManySchema)]).optional(),
  sessions: z.union([z.boolean(), z.lazy(() => SessionFindManySchema)]).optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  assignedMaintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  createdProtocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  maintenanceAuditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => UserCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
