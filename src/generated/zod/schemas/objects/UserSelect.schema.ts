import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { AccountFindManySchema } from '../findManyAccount.schema';
import { SessionFindManySchema } from '../findManySession.schema';
import { CompanyArgsObjectSchema } from './CompanyArgs.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceProtocolFindManySchema } from '../findManyMaintenanceProtocol.schema';
import { MaintenanceAuditLogFindManySchema } from '../findManyMaintenanceAuditLog.schema';
import { UserCountOutputTypeArgsObjectSchema } from './UserCountOutputTypeArgs.schema'

export const UserSelectObjectSchema: z.ZodType<Prisma.UserSelect, Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  email: z.boolean().optional(),
  emailVerified: z.boolean().optional(),
  image: z.boolean().optional(),
  role: z.boolean().optional(),
  accounts: z.union([z.boolean(), z.lazy(() => AccountFindManySchema)]).optional(),
  sessions: z.union([z.boolean(), z.lazy(() => SessionFindManySchema)]).optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  companyId: z.boolean().optional(),
  assignedMaintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  createdProtocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  maintenanceAuditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => UserCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const UserSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  email: z.boolean().optional(),
  emailVerified: z.boolean().optional(),
  image: z.boolean().optional(),
  role: z.boolean().optional(),
  accounts: z.union([z.boolean(), z.lazy(() => AccountFindManySchema)]).optional(),
  sessions: z.union([z.boolean(), z.lazy(() => SessionFindManySchema)]).optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  companyId: z.boolean().optional(),
  assignedMaintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  createdProtocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  maintenanceAuditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => UserCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
