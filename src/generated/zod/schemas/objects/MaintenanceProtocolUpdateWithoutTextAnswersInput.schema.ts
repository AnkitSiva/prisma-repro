import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema } from './MaintenanceUpdateOneRequiredWithoutProtocolsNestedInput.schema';
import { UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema } from './UserUpdateOneRequiredWithoutCreatedProtocolsNestedInput.schema';
import { MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInput.schema';
import { MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema } from './MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInput.schema'

export const MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateWithoutTextAnswersInput, Prisma.MaintenanceProtocolUpdateWithoutTextAnswersInput> = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpdateWithoutTextAnswersInputObjectZodSchema = z.object({
  revision: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  signatureUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  signedBy: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenance: z.lazy(() => MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutProtocolNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUpdateManyWithoutProtocolNestedInputObjectSchema).optional()
}).strict();
