import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema } from './MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInput.schema';
import { UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema } from './UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInput.schema'

export const MaintenanceAuditLogUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateInput, Prisma.MaintenanceAuditLogUpdateInput> = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogUpdateInputObjectZodSchema = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema).optional()
}).strict();
