import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema } from './MaintenanceUpdateOneRequiredWithoutProtocolsNestedInput.schema';
import { MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInput.schema'

export const MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateWithoutCreatedByInput, Prisma.MaintenanceProtocolUpdateWithoutCreatedByInput> = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpdateWithoutCreatedByInputObjectZodSchema = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
