import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema } from './MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInput.schema'

export const MaintenanceAuditLogUpdateWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateWithoutUserInput, Prisma.MaintenanceAuditLogUpdateWithoutUserInput> = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogUpdateWithoutUserInputObjectZodSchema = z.object({
  action: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  oldValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  newValue: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema).optional()
}).strict();
