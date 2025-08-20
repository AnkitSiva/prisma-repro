import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserRoleSchema } from '../enums/UserRole.schema';
import { AccountCreateNestedManyWithoutUserInputObjectSchema } from './AccountCreateNestedManyWithoutUserInput.schema';
import { SessionCreateNestedManyWithoutUserInputObjectSchema } from './SessionCreateNestedManyWithoutUserInput.schema';
import { MaintenanceCreateNestedManyWithoutAssignedToInputObjectSchema } from './MaintenanceCreateNestedManyWithoutAssignedToInput.schema';
import { MaintenanceProtocolCreateNestedManyWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateNestedManyWithoutCreatedByInput.schema';
import { MaintenanceAuditLogCreateNestedManyWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateNestedManyWithoutUserInput.schema'

export const UserCreateWithoutCompanyInputObjectSchema: z.ZodType<Prisma.UserCreateWithoutCompanyInput, Prisma.UserCreateWithoutCompanyInput> = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  accounts: z.lazy(() => AccountCreateNestedManyWithoutUserInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
export const UserCreateWithoutCompanyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  accounts: z.lazy(() => AccountCreateNestedManyWithoutUserInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
