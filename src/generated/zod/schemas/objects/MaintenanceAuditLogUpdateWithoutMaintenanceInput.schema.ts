import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema } from './UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInput.schema'

export const MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUpdateWithoutMaintenanceInput> = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectZodSchema = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema).optional()
}).strict();
