import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema } from './MaintenanceUpdateOneRequiredWithoutProtocolsNestedInput.schema';
import { UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema } from './UserUpdateOneRequiredWithoutCreatedProtocolsNestedInput.schema';
import { MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInput.schema'

export const MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateWithoutBooleanAnswersInput, Prisma.MaintenanceProtocolUpdateWithoutBooleanAnswersInput> = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectZodSchema = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
