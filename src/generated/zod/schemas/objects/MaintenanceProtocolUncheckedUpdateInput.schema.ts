import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInput.schema'

export const MaintenanceProtocolUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedUpdateInput, Prisma.MaintenanceProtocolUncheckedUpdateInput> = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenanceId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdById: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUncheckedUpdateInputObjectZodSchema = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenanceId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdById: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
