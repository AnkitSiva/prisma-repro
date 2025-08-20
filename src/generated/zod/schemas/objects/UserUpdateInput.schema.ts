import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { UserRoleSchema } from '../enums/UserRole.schema';
import { EnumUserRoleFieldUpdateOperationsInputObjectSchema } from './EnumUserRoleFieldUpdateOperationsInput.schema';
import { AccountUpdateManyWithoutUserNestedInputObjectSchema } from './AccountUpdateManyWithoutUserNestedInput.schema';
import { SessionUpdateManyWithoutUserNestedInputObjectSchema } from './SessionUpdateManyWithoutUserNestedInput.schema';
import { CompanyUpdateOneRequiredWithoutUsersNestedInputObjectSchema } from './CompanyUpdateOneRequiredWithoutUsersNestedInput.schema';
import { MaintenanceUpdateManyWithoutAssignedToNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutAssignedToNestedInput.schema';
import { MaintenanceProtocolUpdateManyWithoutCreatedByNestedInputObjectSchema } from './MaintenanceProtocolUpdateManyWithoutCreatedByNestedInput.schema';
import { MaintenanceAuditLogUpdateManyWithoutUserNestedInputObjectSchema } from './MaintenanceAuditLogUpdateManyWithoutUserNestedInput.schema'

export const UserUpdateInputObjectSchema: z.ZodType<Prisma.UserUpdateInput, Prisma.UserUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  emailVerified: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  image: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  role: z.union([UserRoleSchema, z.lazy(() => EnumUserRoleFieldUpdateOperationsInputObjectSchema)]).optional(),
  accounts: z.lazy(() => AccountUpdateManyWithoutUserNestedInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionUpdateManyWithoutUserNestedInputObjectSchema).optional(),
  company: z.lazy(() => CompanyUpdateOneRequiredWithoutUsersNestedInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUpdateManyWithoutAssignedToNestedInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutCreatedByNestedInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutUserNestedInputObjectSchema).optional()
}).strict();
export const UserUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  emailVerified: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  image: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  role: z.union([UserRoleSchema, z.lazy(() => EnumUserRoleFieldUpdateOperationsInputObjectSchema)]).optional(),
  accounts: z.lazy(() => AccountUpdateManyWithoutUserNestedInputObjectSchema).optional(),
  sessions: z.lazy(() => SessionUpdateManyWithoutUserNestedInputObjectSchema).optional(),
  company: z.lazy(() => CompanyUpdateOneRequiredWithoutUsersNestedInputObjectSchema).optional(),
  assignedMaintenances: z.lazy(() => MaintenanceUpdateManyWithoutAssignedToNestedInputObjectSchema).optional(),
  createdProtocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutCreatedByNestedInputObjectSchema).optional(),
  maintenanceAuditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutUserNestedInputObjectSchema).optional()
}).strict();
