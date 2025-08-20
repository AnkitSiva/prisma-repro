import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserRoleSchema } from '../enums/UserRole.schema';
import { AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './AccountUncheckedCreateNestedManyWithoutUserInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutAssignedToInput.schema';
import { MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInput.schema';
import { MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInput.schema'

export const UserUncheckedCreateWithoutSessionsInputObjectSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput> = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  companyId: z.string(),
  accounts: z.lazy(() => AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
export const UserUncheckedCreateWithoutSessionsInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional(),
  companyId: z.string(),
  accounts: z.lazy(() => AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema).optional()
}).strict();
