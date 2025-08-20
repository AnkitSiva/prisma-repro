import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserRoleSchema } from '../enums/UserRole.schema';
import { AccountUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './AccountUncheckedCreateNestedManyWithoutUserInput.schema';
import { SessionUncheckedCreateNestedManyWithoutUserInputObjectSchema } from './SessionUncheckedCreateNestedManyWithoutUserInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutAssignedToInput.schema';
import { MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInput.schema'

export const UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutMaintenanceAuditLogsInput, Prisma.UserUncheckedCreateWithoutMaintenanceAuditLogsInput> = z.object({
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
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional()
}).strict();
export const UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectZodSchema = z.object({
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
  createdProtocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema).optional()
}).strict();
