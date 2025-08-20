import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserRoleSchema } from '../enums/UserRole.schema';
import { AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './AccountUncheckedCreateNestedManyWithoutUserInput.schema';
import { SessionUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './SessionUncheckedCreateNestedManyWithoutUserInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutAssignedToInput.schema';
import { MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInput.schema';
import { MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInput.schema'

export const UserUncheckedCreateInputObjectSchema: z.ZodType<Prisma.UserUncheckedCreateInput, Prisma.UserUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  companyId: z.string(),
  accounts: z.lazy(() => AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
export const UserUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  companyId: z.string(),
  accounts: z.lazy(() => AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
